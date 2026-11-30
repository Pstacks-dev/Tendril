import nodemailer from 'nodemailer';
import {env} from '../config/env.js';

let transport;
if (env.SMTP_URL) transport = nodemailer.createTransport(env.SMTP_URL);

/**
 * Account email is optional until SMTP is configured.
 * Returns true only when delivery succeeds.
 */
export async function sendAccountMail(to, subject, text) {
  if (!transport) {
    if (env.NODE_ENV !== 'production') {
      console.info('[development email]', { to, subject, text });
    } else {
      console.warn('[account email skipped] SMTP_URL is not configured.');
    }
    return false;
  }

  try {
    await transport.sendMail({ from: env.MAIL_FROM, to, subject, text });
    return true;
  } catch (error) {
    console.error('[account email failed]', error?.message || error);
    return false;
  }
}
