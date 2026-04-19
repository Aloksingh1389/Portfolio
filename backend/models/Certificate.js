const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema({
  name:          { type: String, required: true },
  issuer:        { type: String, required: true },
  issueDate:     { type: String, required: true },
  credentialUrl: { type: String },
  image:         { type: String },
  imagePublicId: { type: String },
  skills:        [{ type: String }],
  order:         { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Certificate', certificateSchema);
