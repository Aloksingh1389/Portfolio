const { body, validationResult } = require('express-validator');

// ─── Reusable validator runner ─────────────────────────────
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array().map((e) => ({ field: e.path, msg: e.msg })),
    });
  }
  next();
};

// ─── Auth Validators ──────────────────────────────────────
const loginValidator = [
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
  validate,
];

// ─── Project Validators ───────────────────────────────────
const projectValidator = [
  body('title').notEmpty().withMessage('Title is required').trim(),
  body('description').notEmpty().withMessage('Description is required'),
  body('technologies')
    .isArray({ min: 1 })
    .withMessage('At least one technology is required'),
  validate,
];

// ─── Skill Validators ─────────────────────────────────────
const skillValidator = [
  body('name').notEmpty().withMessage('Skill name is required').trim(),
  body('category')
    .isIn(['frontend', 'backend', 'database', 'devops', 'language', 'other'])
    .withMessage('Invalid category'),
  validate,
];

// ─── Certificate Validators ───────────────────────────────
const certValidator = [
  body('title').notEmpty().withMessage('Title is required').trim(),
  body('organization').notEmpty().withMessage('Organization is required').trim(),
  body('issueDate').isISO8601().withMessage('Valid issue date is required'),
  validate,
];

// ─── Experience Validators ────────────────────────────────
const experienceValidator = [
  body('title').notEmpty().withMessage('Job title is required').trim(),
  body('company').notEmpty().withMessage('Company is required').trim(),
  body('startDate').isISO8601().withMessage('Valid start date is required'),
  body('description').notEmpty().withMessage('Description is required'),
  validate,
];

// ─── Contact Validators ───────────────────────────────────
const contactValidator = [
  body('firstName').notEmpty().withMessage('First name is required').trim(),
  body('lastName').notEmpty().withMessage('Last name is required').trim(),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('subject').notEmpty().withMessage('Subject is required').trim(),
  body('message')
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ min: 10 })
    .withMessage('Message must be at least 10 characters'),
  validate,
];

module.exports = {
  loginValidator,
  projectValidator,
  skillValidator,
  certValidator,
  experienceValidator,
  contactValidator,
};
