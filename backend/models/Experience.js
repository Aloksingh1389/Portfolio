const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  company:     { type: String, required: true },
  location:    { type: String },
  type:        { type: String, enum: ['work','education'], default: 'work' },
  startDate:   { type: String, required: true },
  endDate:     { type: String, default: 'Present' },
  current:     { type: Boolean, default: false },
  description: { type: String, required: true },
  skills:      [{ type: String }],
  order:       { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Experience', experienceSchema);
