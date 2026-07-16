import multer from 'multer';
import path from 'path';
import ApiError from '../utils/ApiError.js';

// Configure multer for in-memory storage (since we'll upload to Cloudinary)
const storage = multer.memoryStorage();

// File filter for images only
const fileFilter = (req, file, cb) => {
  // Allowed file types
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

  if (!allowedTypes.includes(file.mimetype)) {
    return cb(new ApiError(400, 'Only JPG, JPEG, PNG and WEBP images are allowed'));
  }

  cb(null, true);
};

// Configure multer
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
});

// Middleware to handle single image upload
export const uploadSingleImage = upload.single('image');

// Middleware to handle multiple image uploads
export const uploadMultipleImages = upload.array('images', 10);

export default upload;
