import nodemailer from 'nodemailer';
import {env} from '../config/env.js';
let transport;
if(env.SMTP_URL)transport=nodemailer.createTransport(env.SMTP_URL);
export async function sendAccountMail(to,subject,text){if(!transport){if(env.NODE_ENV==='production')throw new Error('Email delivery is not configured. Set SMTP_URL.');console.info('[development email]',{to,subject,text});return false;}await transport.sendMail({from:env.MAIL_FROM,to,subject,text});return true;}
