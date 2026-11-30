export function requireAuth(req,res,next){if(!req.session?.userId)return res.status(401).json({error:{code:'UNAUTHENTICATED',message:'Please log in to continue.'}});next()}
export async function attachUser(req,res,next){try{if(req.session?.userId){const {db}=await import('../config/db.js');req.user=await db('users').where({id:req.session.userId}).first();}next()}catch(e){next(e)}}
