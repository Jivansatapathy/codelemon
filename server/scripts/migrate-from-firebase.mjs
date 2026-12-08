/* Copies the Firestore data into the Railway API. Reads Firebase only; never deletes.
   Run from the repo root:
     railway run --service codelemon node server/scripts/migrate-from-firebase.mjs
   That supplies the new admin login; only the Firebase one is asked for. */
import { readFile } from 'node:fs/promises';
import readline from 'node:readline';

const env = Object.fromEntries((await readFile(new URL('../../client/.env', import.meta.url), 'utf8'))
  .split('\n').filter((line) => /^[A-Z]/.test(line))
  .map((line) => [line.slice(0, line.indexOf('=')), line.slice(line.indexOf('=') + 1).trim().replace(/^["']|["']$/g, '')]));
const API = process.env.API_URL || env.VITE_API_URL;
const KEY = env.VITE_FIREBASE_API_KEY;
const PROJECT = env.VITE_FIREBASE_PROJECT_ID;

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
let hidden = false;
const write = rl._writeToOutput.bind(rl);
rl._writeToOutput = (text) => { if (!hidden) write(text); };
const ask = (question, secret = false) => new Promise((resolve) => {
  rl.question(question, (answer) => {
    if (secret) process.stdout.write('\n');
    hidden = false;
    resolve(answer);
  });
  hidden = secret;
});

const call = async (url, options = {}) => {
  const response = await fetch(url, options);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(`${response.status} ${body.error?.message || body.error || response.statusText}`);
  return body;
};
const json = (method, body, token) => ({
  method,
  headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
  body: JSON.stringify(body),
});

const decode = (value) => {
  const [type, v] = Object.entries(value)[0];
  if (type === 'mapValue') return decodeFields(v.fields);
  if (type === 'arrayValue') return (v.values || []).map(decode);
  if (type === 'integerValue') return Number(v);
  if (type === 'nullValue') return null;
  return v;
};
const decodeFields = (fields = {}) => Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, decode(v)]));

const firebaseEmail = await ask('Firebase admin email: ');
const firebasePassword = await ask('Firebase admin password: ', true);
const newEmail = process.env.ADMIN_EMAIL || await ask('Railway ADMIN_EMAIL: ');
const newPassword = process.env.ADMIN_PASSWORD || await ask('Railway ADMIN_PASSWORD: ', true);
rl.close();

const { idToken } = await call(
  `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${KEY}`,
  json('POST', { email: firebaseEmail, password: firebasePassword, returnSecureToken: true }));
const { token } = await call(`${API}/auth/login`, json('POST', { email: newEmail, password: newPassword }));

for (const name of ['blogPosts', 'jobs', 'serviceProjects', 'inquiries', 'jobApplications']) {
  let pageToken = '';
  let count = 0;
  do {
    const page = await call(
      `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/${name}?pageSize=100&pageToken=${pageToken}`,
      { headers: { Authorization: `Bearer ${idToken}` } });
    for (const doc of page.documents || []) {
      const data = decodeFields(doc.fields);
      data.createdAt ||= doc.createTime;
      data.updatedAt ||= doc.updateTime;
      if (JSON.stringify(data).includes('firebasestorage.googleapis.com')) {
        console.warn(`  note: ${name}/${doc.name.split('/').pop()} still links to a file in Firebase Storage`);
      }
      const id = doc.name.split('/').pop();
      await call(`${API}/content/${name}/${encodeURIComponent(id)}/import`, json('PUT', data, token));
      count += 1;
    }
    pageToken = page.nextPageToken || '';
  } while (pageToken);

  const stored = await call(`${API}/content/${name}`, { headers: { Authorization: `Bearer ${token}` } });
  console.log(`${name}: copied ${count}, now ${stored.length} on Railway`);
}
