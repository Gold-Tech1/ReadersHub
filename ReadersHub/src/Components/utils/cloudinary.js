/**
 * Cloudinary file upload utility
 * Handles image/video uploads to Cloudinary with progress tracking
 */

const CLOUD_NAME = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET;

export const uploadToCloudinary = async (file, { 
  resourceType = 'auto', 
  onProgress, 
  tags = [] 
} = {}) => {
  if (!CLOUD_NAME || !UPLOAD_PRESET) {
    throw new Error('Cloudinary configuration missing');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', UPLOAD_PRESET);
  formData.append('cloud_name', CLOUD_NAME);
  formData.append('tags', tags.join(','));

  const xhr = new XMLHttpRequest();
  xhr.open('POST', `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/${resourceType}/upload`, true);

  return new Promise((resolve, reject) => {
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) {
        const percent = Math.round((e.loaded / e.total) * 100);
        onProgress(percent);
      }
    };

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        const response = JSON.parse(xhr.responseText);
        resolve({
          publicId: response.public_id,
          url: response.secure_url,
          width: response.width,
          height: response.height,
          format: response.format,
          resourceType: response.resource_type
        });
      } else {
        reject(new Error('Upload failed'));
      }
    };

    xhr.onerror = () => {
      reject(new Error('Upload failed'));
    };

    xhr.send(formData);
  });
};

export const getCloudinaryUrl = (publicId, options = {}) => {
  const transformations = [];
  const { width, height, crop, quality, format } = options;

  if (width) transformations.push(`w_${width}`);
  if (height) transformations.push(`h_${height}`);
  if (crop) transformations.push(`c_${crop}`);
  if (quality) transformations.push(`q_${quality}`);
  if (format) transformations.push(`f_${format}`);

  const transformStr = transformations.join(',');
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${
    transformStr ? `${transformStr}/` : ''
  }${publicId}`;
};