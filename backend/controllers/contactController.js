const asyncHandler = require('express-async-handler');
const nodemailer = require('nodemailer');

const sendContact = asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) { res.status(400); throw new Error('Please fill required fields'); }
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });
  try {
    await transporter.sendMail({
      from: email, to: 'eralokhack@gmail.com',
      subject: `Portfolio: ${subject || 'New Message'}`,
      html: `<h2>New Message from ${name}</h2><p><b>Email:</b> ${email}</p><p>${message}</p>`,
    });
  } catch (e) { console.error('Email send failed (non-fatal):', e.message); }
  res.json({ success: true, message: 'Message received!' });
});

module.exports = { sendContact };
