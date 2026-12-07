/* JobApplication model - careers form submissions, including the resume file itself */
const mongoose = require('mongoose');

const jobApplicationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    position: { type: String, required: true },
    coverLetter: { type: String, default: '' },
    resume: {
      data: Buffer,
      filename: String,
      contentType: String,
    },
    // Secret part of the preview link - without it the resume cannot be fetched
    resumeToken: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('JobApplication', jobApplicationSchema);
