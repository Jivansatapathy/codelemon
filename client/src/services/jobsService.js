/* Job postings. Callers catch errors and fall back to the static seed data. */
import { list, get, create, update, remove } from './content';

export const getActiveJobs = () => list('jobs', { public: 1 });
export const getAllJobs = () => list('jobs');
export const getJobById = (id) => get('jobs', id);
export const createJob = (data) => create('jobs', data);
export const updateJob = (id, data) => update('jobs', id, data);
export const deleteJob = (id) => remove('jobs', id);
