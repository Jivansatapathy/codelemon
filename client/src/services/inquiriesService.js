/* Contact/investor inquiries and job applications. Submitting is public;
   everything else needs an admin session. */
import { list, create, update, remove } from './content';
import { uploadToCloudinary } from '../utils/cloudinaryUpload';

export const uploadResume = (file) => uploadToCloudinary(file, 'codelemon/resumes');

export const createInquiry = (data) => create('inquiries', data);
export const getInquiries = () => list('inquiries');
export const markInquiryRead = (id, read = true) => update('inquiries', id, { read });
export const deleteInquiry = (id) => remove('inquiries', id);

export const createJobApplication = (data) => create('jobApplications', data);
export const getJobApplications = () => list('jobApplications');
export const markApplicationRead = (id, read = true) => update('jobApplications', id, { read });
export const deleteJobApplication = (id) => remove('jobApplications', id);
