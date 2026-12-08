/* CRUD for the CMS and inbox collections. Access rules:
     blogPosts / jobs      public sees published / active ones; admin does everything
     serviceProjects       public reads; admin writes
     inquiries / jobApplications   public may only submit; admin does everything else */
const express = require('express');
const rateLimit = require('express-rate-limit');
const models = require('../models/content');
const { readToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

const RULES = {
  blogPosts: { publicFilter: { published: true }, sort: { createdAt: -1 } },
  jobs: { publicFilter: { active: true }, sort: { createdAt: -1 } },
  serviceProjects: { publicFilter: {}, sort: { service: 1, order: 1 } },
  inquiries: { sort: { createdAt: -1 }, submit: ['name', 'email', 'phone', 'subject', 'message', 'company', 'type', 'investmentAmount'] },
  jobApplications: { sort: { createdAt: -1 }, submit: ['name', 'email', 'phone', 'position', 'coverLetter', 'resumeUrl'] },
};

const submitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  skip: (req) => Boolean(readToken(req)),
  message: { error: 'Too many submissions, please try again later.' },
  standardHeaders: true,
  legacyHeaders: false,
});

// The client expects Firestore-style timestamps: { seconds }
const stamp = (date) => (date ? { seconds: Math.floor(new Date(date).getTime() / 1000) } : null);
const output = ({ _id, createdAt, updatedAt, ...rest }) =>
  ({ id: _id, ...rest, createdAt: stamp(createdAt), updatedAt: stamp(updatedAt) });

const clean = (body) => {
  const { id, _id, createdAt, updatedAt, ...rest } = body || {};
  return Object.fromEntries(Object.entries(rest).filter(([key]) => !key.startsWith('$') && !key.includes('.')));
};

const handle = (fn) => (req, res, next) => fn(req, res).catch(next);

router.param('collection', (req, res, next, name) => {
  if (!Object.hasOwn(RULES, name)) return res.status(404).json({ error: 'Not found' });
  req.rules = RULES[name];
  req.model = models[name];
  next();
});

router.get('/:collection', handle(async (req, res) => {
  const admin = readToken(req);
  const { publicFilter, sort } = req.rules;
  if (!admin && !publicFilter) return res.status(401).json({ error: 'Please sign in again.' });

  const filter = admin ? {} : { ...publicFilter };
  // ?public=1 gives an admin the same view as a visitor
  if (req.query.public) Object.assign(filter, publicFilter);
  if (typeof req.query.service === 'string') filter.service = req.query.service;

  const docs = await req.model.find(filter).sort(sort).lean();
  res.json(docs.map(output));
}));

router.get('/:collection/:id', handle(async (req, res) => {
  const admin = readToken(req);
  const { publicFilter } = req.rules;
  if (!admin && !publicFilter) return res.status(401).json({ error: 'Please sign in again.' });

  const doc = await req.model.findOne({ ...(admin ? {} : publicFilter), _id: req.params.id }).lean();
  if (!doc) return res.status(404).json({ error: 'Not found' });
  res.json(output(doc));
}));

router.post('/:collection', submitLimiter, handle(async (req, res) => {
  let data;
  if (readToken(req)) {
    data = clean(req.body);
  } else {
    const fields = req.rules.submit;
    if (!fields) return res.status(401).json({ error: 'Please sign in again.' });
    data = Object.fromEntries(fields
      .filter((key) => typeof req.body?.[key] === 'string')
      .map((key) => [key, req.body[key].slice(0, 5000)]));
    if (!data.name || !data.email) return res.status(400).json({ error: 'Name and email are required.' });
    data.read = false;
  }
  const doc = await req.model.create(data);
  res.status(201).json({ id: doc._id });
}));

router.patch('/:collection/:id', requireAdmin, handle(async (req, res) => {
  const result = await req.model.updateOne({ _id: req.params.id }, { $set: clean(req.body) });
  if (!result.matchedCount) return res.status(404).json({ error: 'Not found' });
  res.json({ success: true });
}));

router.delete('/:collection/:id', requireAdmin, handle(async (req, res) => {
  await req.model.deleteOne({ _id: req.params.id });
  res.json({ success: true });
}));

// One-off import from Firestore: keeps ids and dates, and is safe to run again
router.put('/:collection/:id/import', requireAdmin, handle(async (req, res) => {
  const date = (value) => (value && !Number.isNaN(Date.parse(value)) ? new Date(value) : new Date());
  await req.model.replaceOne(
    { _id: req.params.id },
    { ...clean(req.body), createdAt: date(req.body.createdAt), updatedAt: date(req.body.updatedAt || req.body.createdAt) },
    { upsert: true, timestamps: false }
  );
  res.json({ success: true });
}));

module.exports = router;
