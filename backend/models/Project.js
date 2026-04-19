const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title:        { type: String, required: true, trim: true },
  description:  { type: String, required: true },
  longDesc:     { type: String },
  image:        { type: String },
  imagePublicId:{ type: String },
  techStack:    [{ type: String }],
  liveUrl:      { type: String },
  githubUrl:    { type: String },
  status:       { type: String, enum: ['live','in-progress','archived'], default: 'live' },
  featured:     { type: Boolean, default: false },
  order:        { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Project', projectSchema);
