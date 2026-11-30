import nodemailer from 'nodemailer';

export async function sendVerificationEmail(to, name, token) {
  const link = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;
  if (!process.env.SMTP_HOST) {
    console.log(`[DEV] Link de verificacion para ${to}: ${link}`);
    return;
  }
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  await transporter.sendMail({
    from: process.env.MAIL_FROM,
    to,
    subject: 'Verifica tu cuenta',
    html: `<p>Hola ${name},</p><p>Confirma tu cuenta haciendo click aca: <a href="${link}">${link}</a></p><p>El link vence en 24 horas.</p>`,
  });
}
