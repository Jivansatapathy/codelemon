/* Firestore service functions for blog posts.
   Every export throws a clear error when Firebase isn't configured yet, rather than crashing -
   callers (Blog.jsx, BlogDetail.jsx) already catch this and fall back to static seed data. */
import {
  collection, doc, getDoc, getDocs, addDoc, updateDoc, deleteDoc,
  query, where, orderBy, serverTimestamp
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './config';
import { uploadToCloudinary } from '../utils/cloudinaryUpload';

const requireDb = () => {
  if (!isFirebaseConfigured) throw new Error('Firebase is not configured.');
  return collection(db, 'blogPosts');
};

export const getPublishedPosts = async () => {
  const blogCollection = requireDb();
  const q = query(blogCollection, where('published', '==', true), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getAllPosts = async () => {
  const blogCollection = requireDb();
  const q = query(blogCollection, orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const getPostById = async (id) => {
  requireDb();
  const snapshot = await getDoc(doc(db, 'blogPosts', id));
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() };
};

export const createPost = async (postData) => {
  const blogCollection = requireDb();
  const docRef = await addDoc(blogCollection, {
    ...postData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
};

export const updatePost = async (id, postData) => {
  requireDb();
  await updateDoc(doc(db, 'blogPosts', id), {
    ...postData,
    updatedAt: serverTimestamp(),
  });
};

export const deletePost = async (id) => {
  requireDb();
  await deleteDoc(doc(db, 'blogPosts', id));
};

export const uploadBlogImage = (file) => uploadToCloudinary(file, 'codelemon/blog-images');
