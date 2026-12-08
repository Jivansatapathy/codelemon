/* Blog posts. Callers catch errors and fall back to the static seed data. */
import { list, get, create, update, remove } from './content';
import { uploadToCloudinary } from '../utils/cloudinaryUpload';

export const getPublishedPosts = () => list('blogPosts', { public: 1 });
export const getAllPosts = () => list('blogPosts');
export const getPostById = (id) => get('blogPosts', id);
export const createPost = (data) => create('blogPosts', data);
export const updatePost = (id, data) => update('blogPosts', id, data);
export const deletePost = (id) => remove('blogPosts', id);

export const uploadBlogImage = (file) => uploadToCloudinary(file, 'codelemon/blog-images');
