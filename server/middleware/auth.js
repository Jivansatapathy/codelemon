/* Admin authentication. The credentials live in Railway variables:
     ADMIN_EMAIL, ADMIN_PASSWORD (12+ characters), AUTH_SECRET (32+ random characters)
   Tokens are HMAC-signed and expire; changing either secret signs everyone out. */
const crypto = require('crypto');

const TOKEN_HOURS = 12;

const isConfigured = () =>
  Boolean(process.env.ADMIN_EMAIL)
  && (process.env.ADMIN_PASSWORD || '').length >= 12
  && (process.env.AUTH_SECRET || '').length >= 32;

const digest = (value) => crypto.createHash('sha256').update(String(value)).digest();
const same = (a, b) => crypto.timingSafeEqual(digest(a), digest(b));

const sign = (payload) =>
  crypto.createHmac('sha256', `${process.env.AUTH_SECRET}\n${process.env.ADMIN_PASSWORD}`)
    .update(payload)
    .digest('base64url');

const adminEmail = () => process.env.ADMIN_EMAIL.trim().toLowerCase();

const createToken = () => {
  const payload = Buffer.from(JSON.stringify({
    email: adminEmail(),
    exp: Date.now() + TOKEN_HOURS * 3600 * 1000,
  })).toString('base64url');
  return `${payload}.${sign(payload)}`;
};

const readToken = (req) => {
  const [payload, signature] = (req.get('authorization') || '').replace(/^Bearer /, '').split('.');
  if (!isConfigured() || !payload || !signature || !same(signature, sign(payload))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString());
    return data.exp > Date.now() && data.email === adminEmail() ? data : null;
  } catch {
    return null;
  }
};

const checkCredentials = (email, password) => {
  const emailOk = same(String(email || '').trim().toLowerCase(), adminEmail());
  const passwordOk = same(password || '', process.env.ADMIN_PASSWORD);
  return emailOk && passwordOk;
};

const requireAdmin = (req, res, next) =>
  (readToken(req) ? next() : res.status(401).json({ error: 'Please sign in again.' }));

module.exports = { isConfigured, createToken, readToken, checkCredentials, requireAdmin, adminEmail };
