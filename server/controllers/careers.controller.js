/* Careers controller - stores job applications, emails the resume to the team and serves the preview link */
const crypto = require('crypto');
const path = require('path');
const mongoose = require('mongoose');
const multer = require('multer');
const { body, validationResult } = require('express-validator');
const JobApplication = require('../models/JobApplication');
const { sendNotificationEmail } = require('../utils/mailer');

// Extension -> served content type and the bytes a genuine file of that type starts with
const FILE_TYPES = {
  '.pdf': { contentType: 'application/pdf', magic: '25504446' },
  '.doc': { contentType: 'application/msword', magic: 'd0cf11e0' },
  '.docx': { contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', magic: '504b0304' },
};

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1, fields: 10 },
  defParamCharset: 'utf8',
}).single('resume');

exports.uploadResume = (req, res, next) => {
  upload(req, res, (err) => {
    if (!err) return next();
    const error = err.code === 'LIMIT_FILE_SIZE' ? 'Resume must be smaller than 10MB.' : 'Could not read the uploaded file.';
    res.status(400).json({ error });
  });
};

const field = (name, label, max) =>
  body(name)
    .trim()
    .notEmpty().withMessage(`${label} is required`)
    .isLength({ max }).withMessage(`${label} must be less than ${max} characters`);

exports.validateApplication = [
  field('name', 'Name', 100),
  field('phone', 'Phone number', 20),
  field('position', 'Position', 150),
  body('email').trim().isEmail().withMessage('Valid email is required'),
  body('coverLetter').optional().isLength({ max: 5000 }).withMessage('Cover letter must be less than 5000 characters'),
];

const publicBaseUrl = (req) => {
  if (process.env.PUBLIC_API_URL) return process.env.PUBLIC_API_URL.replace(/\/+$/, '');
  if (process.env.RAILWAY_PUBLIC_DOMAIN) return `https://${process.env.RAILWAY_PUBLIC_DOMAIN}/api`;
  return `${req.protocol}://${req.get('host')}/api`;
};

// POST /api/careers/apply (multipart/form-data, optional "resume" file)
exports.apply = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ error: errors.array()[0].msg });
    }

    const { name, email, phone, position, coverLetter = '' } = req.body;

    let resume;
    if (req.file) {
      const type = FILE_TYPES[path.extname(req.file.originalname).toLowerCase()];
      if (!type || req.file.buffer.subarray(0, 4).toString('hex') !== type.magic) {
        return res.status(400).json({ error: 'Resume must be a PDF or Word document.' });
      }
      resume = { data: req.file.buffer, filename: req.file.originalname.slice(-120), contentType: type.contentType };
    }

    const application = await JobApplication.create({
      name,
      email: email.toLowerCase(),
      phone,
      position,
      coverLetter,
      resume,
      resumeToken: resume ? crypto.randomBytes(24).toString('hex') : undefined,
    });

    const resumeUrl = resume
      ? `${publicBaseUrl(req)}/careers/resume/${application.id}/${application.resumeToken}`
      : '';
    // Browsers can display PDFs but not Word files, which download instead
    const isPdf = resume?.contentType === 'application/pdf';

    // Sent in the background so the response is never blocked by email delivery.
    sendNotificationEmail(
      {
        name,
        email: application.email,
        phone,
        subject: `Job Application: ${position}`,
        message: `${coverLetter || 'No cover letter.'}${resume ? '' : '\n\nNo resume attached.'}`,
      },
      {
        subjectLine: `Job application from ${name}: ${position}`,
        heading: 'New job application',
        action: resume && { url: resumeUrl, label: isPdf ? 'Preview resume' : 'Download resume' },
        attachment: resume && { filename: resume.filename, content: resume.data, contentType: resume.contentType },
      }
    ).catch((emailError) => {
      console.error('Email sending failed:', emailError.message || emailError);
    });

    res.json({ success: true, resumeUrl });
  } catch (error) {
    console.error('Error submitting application:', error);
    res.status(500).json({ error: 'Failed to submit application' });
  }
};

// GET /api/careers/resume/:id/:token
exports.previewResume = async (req, res) => {
  try {
    const { id, token } = req.params;
    const application = mongoose.isValidObjectId(id) ? await JobApplication.findById(id) : null;
    const expected = Buffer.from(application?.resumeToken || '');
    const given = Buffer.from(token);
    if (!expected.length || expected.length !== given.length || !crypto.timingSafeEqual(expected, given)) {
      return res.status(404).json({ error: 'Resume not found' });
    }

    const { data, filename, contentType } = application.resume;
    const disposition = contentType === 'application/pdf' ? 'inline' : 'attachment';
    // Helmet's policy (object-src 'none') can stop the browser's built-in PDF viewer
    res.removeHeader('Content-Security-Policy');
    res.set({
      'Content-Type': contentType,
      'Content-Disposition': `${disposition}; filename*=UTF-8''${encodeURIComponent(filename).replace(/['()*]/g, '_')}`,
      'Cache-Control': 'private, no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    });
    res.send(data);
  } catch (error) {
    console.error('Error loading resume:', error);
    res.status(500).json({ error: 'Failed to load resume' });
  }
};
