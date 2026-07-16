import express from 'express';
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
  uploadProductImage,
} from '../controllers/product.controller.js';
import { uploadSingleImage } from '../middleware/upload.middleware.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public routes
router.get('/', getAllProducts);
router.get('/category/:category', getProductsByCategory);  // Define before /:id to avoid conflicts
router.get('/:id', getProductById);

// Admin routes (authentication middleware to be added later)
router.post('/', createProduct);
router.put('/:id', updateProduct);
router.patch('/:id', updateProduct);  // Alias for partial updates
router.delete('/:id', deleteProduct);

// Image upload route (protected)
router.post('/:id/upload-image', authMiddleware, adminMiddleware, uploadSingleImage, uploadProductImage);

export default router;
