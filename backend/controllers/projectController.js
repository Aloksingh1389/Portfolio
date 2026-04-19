const asyncHandler = require('express-async-handler');
const Project = require('../models/Project');
const { cloudinary } = require('../config/cloudinary');

// @route GET /api/projects  (public)
const getProjects = asyncHandler(async (req, res) => {
  const filter = req.query.featured === 'true' ? { featured: true } : {};
  const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
  res.json({ success: true, count: projects.length, data: projects });
});

// @route GET /api/projects/:id  (public)
const getProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) { res.status(404); throw new Error('Project not found'); }
  res.json({ success: true, data: project });
});

// @route POST /api/projects  (admin)
const createProject = asyncHandler(async (req, res) => {
  const { title, description, longDesc, techStack, liveUrl, githubUrl, status, featured, order } = req.body;
  const image = req.file?.path || '';
  const imagePublicId = req.file?.filename || '';

  const project = await Project.create({
    title, description, longDesc, image, imagePublicId,
    techStack: techStack ? JSON.parse(techStack) : [],
    liveUrl, githubUrl, status, featured, order,
  });
  res.status(201).json({ success: true, data: project });
});

// @route PUT /api/projects/:id  (admin)
const updateProject = asyncHandler(async (req, res) => {
  let project = await Project.findById(req.params.id);
  if (!project) { res.status(404); throw new Error('Project not found'); }

  if (req.file) {
    if (project.imagePublicId) await cloudinary.uploader.destroy(project.imagePublicId);
    req.body.image = req.file.path;
    req.body.imagePublicId = req.file.filename;
  }
  if (req.body.techStack) req.body.techStack = JSON.parse(req.body.techStack);

  project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.json({ success: true, data: project });
});

// @route DELETE /api/projects/:id  (admin)
const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) { res.status(404); throw new Error('Project not found'); }
  if (project.imagePublicId) await cloudinary.uploader.destroy(project.imagePublicId);
  await project.deleteOne();
  res.json({ success: true, message: 'Project deleted' });
});

module.exports = { getProjects, getProject, createProject, updateProject, deleteProject };
