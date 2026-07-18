/* Firestore service functions for contact/investor inquiries and job applications,
   plus resume upload to Firebase Storage. Create calls are public (no auth required -
   these back public-facing forms); everything else requires an admin session. */
import {
  collection, doc, getDocs, addDoc, updateDoc, deleteDoc, query, orderBy, serverTimestamp
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, isFirebaseConfigured } from './config';

const requireDb = (name) => {
  if (!isFirebaseConfigured) throw new Error('Firebase is not configured.');
  return collection(db, name);
};

/* Resumes */
export const uploadResume = async (file) => {
  if (!isFirebaseConfigured) throw new Error('Firebase is not configured.');
  const fileName = `resumes/${Date.now()}-${file.name}`;
  const storageRef = ref(storage, fileName);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
};

/* Inquiries (Contact + Investors forms) */
export const createInquiry = async (data) => {
  const inquiriesCollection = requireDb('inquiries');
  const docRef = await addDoc(inquiriesCollection, {
    ...data,
    read: false,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getInquiries = async () => {
  const inquiriesCollection = requireDb('inquiries');
  const q = query(inquiriesCollection, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const markInquiryRead = async (id, read = true) => {
  await updateDoc(doc(db, 'inquiries', id), { read });
};

export const deleteInquiry = async (id) => {
  await deleteDoc(doc(db, 'inquiries', id));
};

/* Job Applications */
export const createJobApplication = async (data) => {
  const applicationsCollection = requireDb('jobApplications');
  const docRef = await addDoc(applicationsCollection, {
    ...data,
    read: false,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
};

export const getJobApplications = async () => {
  const applicationsCollection = requireDb('jobApplications');
  const q = query(applicationsCollection, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const markApplicationRead = async (id, read = true) => {
  await updateDoc(doc(db, 'jobApplications', id), { read });
};

export const deleteJobApplication = async (id) => {
  await deleteDoc(doc(db, 'jobApplications', id));
};
