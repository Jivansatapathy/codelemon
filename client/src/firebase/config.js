/* Firebase app initialization - Auth, Firestore, and Storage for the admin panel / blog / jobs CMS.
   Guarded so the rest of the site keeps working even before real Firebase credentials are set:
   getAuth()/getFirestore() throw synchronously on an invalid config, and since every page
   imports this module (directly or via blogService/jobsService), an unguarded throw here would
   take down the entire site, not just the admin panel. */
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);

let app = null;
let auth = null;
let db = null;
let storage = null;

if (isFirebaseConfigured) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);
} else if (import.meta.env.DEV) {
  // eslint-disable-next-line no-console
  console.warn(
    '[Firebase] Not configured - set VITE_FIREBASE_* values in client/.env to enable the admin panel, blog CMS, and job postings. Public pages fall back to static seed data until then.'
  );
}

export { auth, db, storage };
export default app;
