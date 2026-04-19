const asyncHandler = require('express-async-handler');
const Experience = require('../models/Experience');

const getExperiences = asyncHandler(async (req, res) => {
  const filter = req.query.type ? { type: req.query.type } : {};
  const data = await Experience.find(filter).sort({ order: 1, createdAt: -1 });
  res.json({ success: true, data });
});

const createExperience = asyncHandler(async (req, res) => {
  if (req.body.skills && typeof req.body.skills === 'string') req.body.skills = JSON.parse(req.body.skills);
  const exp = await Experience.create(req.body);
  res.status(201).json({ success: true, data: exp });
});

const updateExperience = asyncHandler(async (req, res) => {
  if (req.body.skills && typeof req.body.skills === 'string') req.body.skills = JSON.parse(req.body.skills);
  const exp = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!exp) { res.status(404); throw new Error('Not found'); }
  res.json({ success: true, data: exp });
});

const deleteExperience = asyncHandler(async (req, res) => {
  const exp = await Experience.findById(req.params.id);
  if (!exp) { res.status(404); throw new Error('Not found'); }
  await exp.deleteOne();
  res.json({ success: true, message: 'Deleted' });
});

module.exports = { getExperiences, createExperience, updateExperience, deleteExperience };
