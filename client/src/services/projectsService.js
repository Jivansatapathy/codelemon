/* Service-page project showcases. Callers fall back to each page's seed data. */
import { list, get, create, update, remove } from './content';
import { uploadToCloudinary } from '../utils/cloudinaryUpload';

export const uploadProjectImage = (file) => uploadToCloudinary(file, 'codelemon/project-images');

export const getProjectsByService = (service) => list('serviceProjects', { service });
export const getAllProjects = () => list('serviceProjects');
export const getProjectById = (id) => get('serviceProjects', id);
export const createProject = (data) => create('serviceProjects', data);
export const updateProject = (id, data) => update('serviceProjects', id, data);
export const deleteProject = (id) => remove('serviceProjects', id);
