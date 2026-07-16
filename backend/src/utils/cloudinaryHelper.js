import cloudinary from '../config/cloudinary.js';
import ApiError from './ApiError.js';

/**
 * Upload image to Cloudinary
 * @param {Buffer} fileBuffer - Image file buffer from multer
 * @param {String} folder - Cloudinary folder path
 * @returns {Object} { secure_url, public_id }
 */
export const uploadImageToCloudinary = async (fileBuffer, folder = 'peace-aqua/products') => {
  try {
    if (!fileBuffer) {
      throw new ApiError(400, 'No image file provided');
    }

    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.v2.uploader.upload_stream(
        {
          folder: folder,
          resource_type: 'auto',
          quality: 'auto',
          fetch_format: 'auto',
        },
        (error, result) => {
          if (error) {
            console.error('Cloudinary upload error:', error);
            reject(new ApiError(500, 'Failed to upload image to Cloudinary'));
          } else {
            resolve({
              secure_url: result.secure_url,
              public_id: result.public_id,
              url: result.url,
            });
          }
        }
      );

      uploadStream.end(fileBuffer);
    });
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, 'Image upload failed: ' + error.message);
  }
};

/**
 * Delete image from Cloudinary
 * @param {String} publicId - Cloudinary public_id
 * @returns {Object} Deletion result
 */
export const deleteImageFromCloudinary = async (publicId) => {
  try {
    if (!publicId) {
      return { success: false, message: 'No public_id provided' };
    }

    const result = await cloudinary.v2.uploader.destroy(publicId);
    return result;
  } catch (error) {
    console.error('Cloudinary delete error:', error);
    // Don't throw error for deletion failures to prevent blocking other operations
    return { success: false, error: error.message };
  }
};

/**
 * Get image details from Cloudinary
 * @param {String} publicId - Cloudinary public_id
 * @returns {Object} Image details
 */
export const getImageDetails = async (publicId) => {
  try {
    if (!publicId) {
      return null;
    }

    const result = await cloudinary.v2.api.resource(publicId);
    return result;
  } catch (error) {
    console.error('Cloudinary fetch error:', error);
    return null;
  }
};

export default {
  uploadImageToCloudinary,
  deleteImageFromCloudinary,
  getImageDetails,
};
