const asyncHandler = require('express-async-handler');
const Certificate = require('../models/Certificate');
const { cloudinary } = require('../config/cloudinary');

const getCertificates = asyncHandler(async (req, res) => {
  const certs = await Certificate.find().sort({ order: 1, createdAt: -1 });
  res.json({ success: true, data: certs });
});

const createCertificate = asyncHandler(async (req, res) => {
  if (req.body.skills && typeof req.body.skills === 'string') req.body.skills = JSON.parse(req.body.skills);
  const cert = await Certificate.create({ ...req.body, image: req.file?.path || '', imagePublicId: req.file?.filename || '' });
  res.status(201).json({ success: true, data: cert });
});

const updateCertificate = asyncHandler(async (req, res) => {
  let cert = await Certificate.findById(req.params.id);
  if (!cert) { res.status(404); throw new Error('Not found'); }
  if (req.file) {
    if (cert.imagePublicId) await cloudinary.uploader.destroy(cert.imagePublicId);
    req.body.image = req.file.path;
    req.body.imagePublicId = req.file.filename;
  }
  if (req.body.skills && typeof req.body.skills === 'string') req.body.skills = JSON.parse(req.body.skills);
  cert = await Certificate.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, data: cert });
});

const deleteCertificate = asyncHandler(async (req, res) => {
  const cert = await Certificate.findById(req.params.id);
  if (!cert) { res.status(404); throw new Error('Not found'); }
  if (cert.imagePublicId) await cloudinary.uploader.destroy(cert.imagePublicId);
  await cert.deleteOne();
  res.json({ success: true, message: 'Deleted' });
});

module.exports = { getCertificates, createCertificate, updateCertificate, deleteCertificate };
