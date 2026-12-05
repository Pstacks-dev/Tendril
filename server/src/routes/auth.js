import {Router} from 'express';
import rateLimit from 'express-rate-limit';
import {z} from 'zod';
import {hash,verify} from '@node-rs/argon2';
import {randomBytes} from 'node:crypto';
import {db} from '../config/db.js';
import {requireAuth} from '../middleware/auth.js';
import {sendAccountMail} from '../services/mail.js';

const router=Router();
const authLimiter=rateLimit({
  windowMs:15*60*1000,
  limit:process.env.NODE_ENV==='test'?1000:10,
  standardHeaders:true,
  legacyHeaders:false,
  message:{error:{code:'AUTH_RATE_LIMIT',message:'Too many account attempts. Wait a little and try again.'}}
});
const credentials=z.object({
  email:z.string().email().max(254).transform(v=>v.toLowerCase()),
  password:z.string().min(10).max(128)
});

router.post('/signup',authLimiter,async(req,res,next)=>{
  try{
    const p=credentials.extend({name:z.string().trim().min(2).max(60)}).parse(req.body);
    if(await db('users').where({email:p.email}).first()){
      return res.status(409).json({error:{code:'EMAIL_EXISTS',message:'An account already uses this email. Log in or reset your password.'}});
    }

    const token=randomBytes(24).toString('hex');
    const inserted=await db('users').insert({
      email:p.email,
      password_hash:await hash(p.password),
      name:p.name,
      verification_token:token,
      verification_expires:new Date(Date.now()+24*60*60*1000)
    }).returning('id');
    const id=typeof inserted[0]==='object'?inserted[0].id:inserted[0];
    if(id===undefined||id===null)throw new Error('User creation did not return an ID');

    await new Promise((resolve,reject)=>req.session.regenerate(err=>err?reject(err):resolve()));
    req.session.userId=id;

    // Do not make account creation depend on SMTP availability. Render's
    // free service can experience slow outbound SMTP connections; sending the
    // verification email in the request path caused the browser to time out
    // after the user had already been inserted successfully.
    res.status(201).json({
      user:{id,email:p.email,name:p.name,emailVerified:false},
      emailVerificationPending:true,
      message:'Account created successfully. You can start learning now; check your email for verification instructions.'
    });

    // Deliver verification asynchronously. If SMTP is unavailable, clear the
    // unusable token so the account remains usable and can request a new link.
    sendAccountMail(
      p.email,
      'Verify your Trendril email',
      `Welcome to Trendril, ${p.name}. Verify your email: ${process.env.APP_ORIGIN||'http://localhost:3000'}/verify-email?token=${token}`
    ).then(async emailSent=>{
      if(!emailSent)await db('users').where({id}).update({verification_token:null,verification_expires:null});
    }).catch(async error=>{
      console.error('[signup verification email failed]',error?.message||error);
      await db('users').where({id}).update({verification_token:null,verification_expires:null}).catch(()=>{});
    });
    return;
  }catch(e){next(e)}
});

router.post('/login',authLimiter,async(req,res,next)=>{
  try{
    const p=credentials.parse(req.body);
    const user=await db('users').where({email:p.email}).first();
    if(!user||!(await verify(user.password_hash,p.password))){
      return res.status(401).json({error:{code:'INVALID_CREDENTIALS',message:'Email or password is incorrect.'}});
    }
    req.session.regenerate(err=>{
      if(err)return next(err);
      req.session.userId=user.id;
      res.json({user:{id:user.id,email:user.email,name:user.name,emailVerified:!!user.email_verified}});
    });
  }catch(e){next(e)}
});

router.post('/logout',(req,res)=>req.session.destroy(()=>{
  res.clearCookie('trendril.sid');
  res.status(204).end();
}));

router.get('/me',requireAuth,async(req,res,next)=>{
  try{
    const u=await db('users').where({id:req.session.userId}).first();
    if(!u)return res.status(401).end();
    res.json({user:{id:u.id,email:u.email,name:u.name,avatarUrl:u.avatar_url,emailVerified:!!u.email_verified,theme:u.theme}});
  }catch(e){next(e)}
});

router.post('/forgot-password',authLimiter,async(req,res,next)=>{
  try{
    const email=z.string().email().parse(req.body.email).toLowerCase();
    const u=await db('users').where({email}).first();
    let developmentResetToken;

    if(u){
      const token=randomBytes(32).toString('hex');
      await db('users').where({id:u.id}).update({
        reset_token:token,
        reset_expires:new Date(Date.now()+3600000)
      });

      const emailSent=await sendAccountMail(
        email,
        'Reset your Trendril password',
        `Use this one-time link within one hour: ${process.env.APP_ORIGIN||'http://localhost:3000'}/reset-password?token=${token}`
      );

      if(process.env.NODE_ENV!=='production'){
        developmentResetToken=token;
      }else if(!emailSent){
        await db('users').where({id:u.id}).update({reset_token:null,reset_expires:null});
      }
    }

    const response={message:'If the account exists, reset instructions have been sent.'};
    if(process.env.NODE_ENV!=='production'&&developmentResetToken){
      response.message='Development reset token generated. Use it to complete the password reset.';
      response.developmentResetToken=developmentResetToken;
    }
    res.json(response);
  }catch(e){next(e)}
});

router.post('/reset-password',authLimiter,async(req,res,next)=>{
  try{
    const p=z.object({token:z.string().min(20),password:z.string().min(10).max(128)}).parse(req.body);
    const u=await db('users').where({reset_token:p.token}).first();
    if(!u||!u.reset_expires||new Date(u.reset_expires)<new Date()){
      return res.status(400).json({error:{code:'RESET_INVALID',message:'This reset link is invalid or expired. Request another one.'}});
    }
    await db('users').where({id:u.id}).update({
      password_hash:await hash(p.password),
      reset_token:null,
      reset_expires:null
    });
    res.json({message:'Password updated. You can now log in.'});
  }catch(e){next(e)}
});

router.post('/verify-email',authLimiter,async(req,res,next)=>{
  try{
    const token=z.string().min(20).parse(req.body.token);
    const user=await db('users').where({verification_token:token}).first();
    if(!user||!user.verification_expires||new Date(user.verification_expires)<new Date()){
      return res.status(400).json({error:{code:'TOKEN_INVALID',message:'Verification link is invalid or expired. Request a new one.'}});
    }
    const n=await db('users').where({id:user.id}).update({
      email_verified:true,
      verification_token:null,
      verification_expires:null
    });
    if(!n)return res.status(400).json({error:{code:'TOKEN_INVALID',message:'Verification link is invalid or has already been used.'}});
    res.json({message:'Email verified.'});
  }catch(e){next(e)}
});

export default router;
