import nodemailer from 'nodemailer';
import { env } from '../config/env.js';

let transporter = null;

function getTransporter() {
  if (transporter) return transporter;
  if (!env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    return null;
  }
  transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.secure,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass,
    },
  });
  return transporter;
}

/**
 * Send email notification via Nodemailer when SMTP is configured.
 * Returns { sent: boolean, reason?: string }.
 */
export async function sendNotificationEmail({ subject, text, replyTo }) {
  const client = getTransporter();
  if (!client) {
    return { sent: false, reason: 'SMTP not configured; enquiry persisted locally.' };
  }

  await client.sendMail({
    from: `"Shanix Website" <${env.smtp.user}>`,
    to: env.mailTo,
    replyTo,
    subject,
    text,
  });

  return { sent: true };
}
