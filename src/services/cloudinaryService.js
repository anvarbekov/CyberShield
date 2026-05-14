/**
 * Cloudinary Upload Service
 * Handles file uploads for threat evidence, screenshots, reports
 */

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET || 'cybershield_uploads';

export async function uploadToCloudinary(file, folder = 'cybershield') {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  formData.append('folder', folder);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/auto/upload`,
    { method: 'POST', body: formData }
  );

  if (!res.ok) throw new Error('Cloudinary upload failed');
  return res.json();
}

export async function uploadAvatar(file, userId) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  formData.append('folder', `cybershield/avatars`);
  formData.append('public_id', `avatar_${userId}`);
  formData.append('overwrite', 'true');

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: 'POST', body: formData }
  );

  if (!res.ok) throw new Error('Avatar upload failed');
  const data = await res.json();
  return data.secure_url;
}

export function getOptimizedUrl(publicId, { width = 800, quality = 'auto', format = 'auto' } = {}) {
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/w_${width},q_${quality},f_${format}/${publicId}`;
}
