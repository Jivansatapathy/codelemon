/* Firestore service functions for service-page project showcases (Web Development,
   App Development, etc.). Every export throws a clear error when Firebase isn't
   configured yet, rather than crashing - callers already catch this and fall
   back to each page's static seed data. */
import {
  collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc,
  query, where, orderBy, serverTimestamp
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { db, storage, isFirebaseConfigured } from './config';

const requireDb = () => {
  if (!isFirebaseConfigured) throw new Error('Firebase is not configured.');
  return collection(db, 'serviceProjects');
};

export const uploadProjectImage = async (file) => {
  if (!isFirebaseConfigured) throw new Error('Firebase is not configured.');
  const fileName = `project-images/${Date.now()}-${file.name}`;
  const storageRef = ref(storage, fileName);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
};

export const getProjectsByService = async (service) => {
  const projectsCollection = requireDb();
  const q = query(projectsCollection, where('service', '==', service), orderBy('order', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getAllProjects = async () => {
  const projectsCollection = requireDb();
  const q = query(projectsCollection, orderBy('service', 'asc'), orderBy('order', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getProjectById = async (id) => {
  requireDb();
  const snapshot = await getDoc(doc(db, 'serviceProjects', id));
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
};

export const createProject = async (projectData) => {
  const projectsCollection = requireDb();
  const docRef = await addDoc(projectsCollection, {
    ...projectData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
};

export const updateProject = async (id, projectData) => {
  requireDb();
  await updateDoc(doc(db, 'serviceProjects', id), {
    ...projectData,
    updatedAt: serverTimestamp(),
  });
};

export const deleteProject = async (id) => {
  requireDb();
  await deleteDoc(doc(db, 'serviceProjects', id));
};
