/* Cloudinary unsigned upload - used in place of Firebase Storage (which requires
   the paid Blaze plan) for every file upload across the admin panel and public
   forms: blog images, service project images, resumes.

   Requires an unsigned upload preset configured in the Cloudinary dashboard
   (Settings -> Upload -> Upload presets -> Add upload preset -> Signing Mode:
   Unsigned). Set these in client/.env:
     VITE_CLOUDINARY_CLOUD_NAME=your-cloud-name
     VITE_CLOUDINARY_UPLOAD_PRESET=your-preset-name */

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

export const isCloudinaryConfigured = Boolean(CLOUD_NAME && UPLOAD_PRESET);

if (!isCloudinaryConfigured && import.meta.env.DEV) {
  console.warn('[Cloudinary] Not configured - set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in client/.env.');
}

/* Uploads any file (image, PDF, doc) to Cloudinary and returns its public URL.
   The "auto" resource type lets Cloudinary detect images vs. raw files (resumes)
   automatically, so this one function covers every upload case in the app. */
export const uploadToCloudinary = async (file, folder = 'codelemon') => {
  if (!isCloudinaryConfigured) {
    throw new Error('Cloudinary is not configured. Set VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in client/.env.');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  formData.append('folder', folder);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    throw new Error(errorBody?.error?.message || 'Failed to upload file to Cloudinary.');
  }

  const data = await response.json();
  return data.secure_url;
};
