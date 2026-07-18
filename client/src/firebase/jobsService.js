/* Firestore service functions for job postings.
   Every export throws a clear error when Firebase isn't configured yet, rather than crashing -
   callers (Careers.jsx) already catch this and fall back to static seed data. */
import {
  collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc,
  query, where, orderBy, serverTimestamp
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './config';

const requireDb = () => {
  if (!isFirebaseConfigured) throw new Error('Firebase is not configured.');
  return collection(db, 'jobs');
};

export const getActiveJobs = async () => {
  const jobsCollection = requireDb();
  const q = query(jobsCollection, where('active', '==', true), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getAllJobs = async () => {
  const jobsCollection = requireDb();
  const q = query(jobsCollection, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getJobById = async (id) => {
  requireDb();
  const snapshot = await getDoc(doc(db, 'jobs', id));
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
};

export const createJob = async (jobData) => {
  const jobsCollection = requireDb();
  const docRef = await addDoc(jobsCollection, {
    ...jobData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
};

export const updateJob = async (id, jobData) => {
  requireDb();
  await updateDoc(doc(db, 'jobs', id), {
    ...jobData,
    updatedAt: serverTimestamp(),
  });
};

export const deleteJob = async (id) => {
  requireDb();
  await deleteDoc(doc(db, 'jobs', id));
};
