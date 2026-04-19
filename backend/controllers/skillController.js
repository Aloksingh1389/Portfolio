const asyncHandler = require('express-async-handler');
const Skill = require('../models/Skill');

const getSkills = asyncHandler(async (req, res) => {
  const skills = await Skill.find().sort({ order: 1 });
  const grouped = skills.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});
  res.json({ success: true, data: grouped });
});

const createSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.create(req.body);
  res.status(201).json({ success: true, data: skill });
});

const updateSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!skill) { res.status(404); throw new Error('Skill not found'); }
  res.json({ success: true, data: skill });
});

const deleteSkill = asyncHandler(async (req, res) => {
  const skill = await Skill.findById(req.params.id);
  if (!skill) { res.status(404); throw new Error('Skill not found'); }
  await skill.deleteOne();
  res.json({ success: true, message: 'Skill deleted' });
});

module.exports = { getSkills, createSkill, updateSkill, deleteSkill };
