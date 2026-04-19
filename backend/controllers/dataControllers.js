// ══════════════════════════════════════════════════════════
//  skillController.js
// ══════════════════════════════════════════════════════════
const asyncHandler = require('express-async-handler');
const Skill = require('../models/Skill');
const Certificate = require('../models/Certificate');
const Experience = require('../models/Experience');
const Contact = require('../models/Contact');
const nodemailer = require('nodemailer');

// ─────────────────────────── SKILLS ──────────────────────

const getSkills = asyncHandler(async (req, res) => {
  const { category } = req.query;
  const filter = category ? { category } : {};
  const skills = await Skill.find(filter).sort({ order: 1, name: 1 });
  res.json({ success: true, count: skills.length, data: skills });
});

const createSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.create(req.body);
  res.status(201).json({ success: true, data: skill });
});

const updateSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true,
  });
  if (!skill) { res.status(404); throw new Error('Skill not found'); }
  res.json({ success: true, data: skill });
});

const deleteSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndDelete(req.params.id);
  if (!skill) { res.status(404); throw new Error('Skill not found'); }
  res.json({ success: true, message: 'Skill deleted' });
});

// ─────────────────────── CERTIFICATES ────────────────────

const getCertificates = asyncHandler(async (req, res) => {
  const certs = await Certificate.find().sort({ order: 1, issueDate: -1 });
  res.json({ success: true, count: certs.length, data: certs });
});

const createCertificate = asyncHandler(async (req, res) => {
  const cert = await Certificate.create(req.body);
  res.status(201).json({ success: true, data: cert });
});

const updateCertificate = asyncHandler(async (req, res) => {
  const cert = await Certificate.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true,
  });
  if (!cert) { res.status(404); throw new Error('Certificate not found'); }
  res.json({ success: true, data: cert });
});

const deleteCertificate = asyncHandler(async (req, res) => {
  const cert = await Certificate.findByIdAndDelete(req.params.id);
  if (!cert) { res.status(404); throw new Error('Certificate not found'); }
  res.json({ success: true, message: 'Certificate deleted' });
});

// ─────────────────────── EXPERIENCE ──────────────────────

const getExperiences = asyncHandler(async (req, res) => {
  const { type } = req.query;
  const filter = type ? { type } : {};
  const exp = await Experience.find(filter).sort({ startDate: -1 });
  res.json({ success: true, count: exp.length, data: exp });
});

const createExperience = asyncHandler(async (req, res) => {
  const exp = await Experience.create(req.body);
  res.status(201).json({ success: true, data: exp });
});

const updateExperience = asyncHandler(async (req, res) => {
  const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, {
    new: true, runValidators: true,
  });
  if (!exp) { res.status(404); throw new Error('Experience not found'); }
  res.json({ success: true, data: exp });
});

const deleteExperience = asyncHandler(async (req, res) => {
  const exp = await Experience.findByIdAndDelete(req.params.id);
  if (!exp) { res.status(404); throw new Error('Experience not found'); }
  res.json({ success: true, message: 'Experience deleted' });
});

// ─────────────────────── CONTACT ─────────────────────────

const sendContact = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, subject, message } = req.body;

  // Save to DB
  const contact = await Contact.create({ firstName, lastName, email, subject, message });

  // Send email notification
  try {
    const transporter = nodemailer.createTransporter({
      service: process.env.EMAIL_SERVICE,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER,
      subject: `[Portfolio] ${subject} – from ${firstName} ${lastName}`,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>From:</strong> ${firstName} ${lastName} (${email})</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <hr/>
        <p>${message.replace(/\n/g, '<br/>')}</p>
      `,
    });
  } catch (emailErr) {
    // Don't fail the request if email fails
    console.error('Email send error:', emailErr.message);
  }

  res.status(201).json({
    success: true,
    message: 'Message sent successfully! I will get back to you soon.',
    data: contact,
  });
});

// Admin: get all messages
const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find().sort({ createdAt: -1 });
  res.json({ success: true, count: contacts.length, data: contacts });
});

// Admin: mark as read
const markContactRead = asyncHandler(async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(
    req.params.id,
    { isRead: true },
    { new: true }
  );
  if (!contact) { res.status(404); throw new Error('Message not found'); }
  res.json({ success: true, data: contact });
});

// Admin: delete message
const deleteContact = asyncHandler(async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.json({ success: true, message: 'Message deleted' });
});

module.exports = {
  // Skills
  getSkills, createSkill, updateSkill, deleteSkill,
  // Certificates
  getCertificates, createCertificate, updateCertificate, deleteCertificate,
  // Experience
  getExperiences, createExperience, updateExperience, deleteExperience,
  // Contact
  sendContact, getContacts, markContactRead, deleteContact,
};
