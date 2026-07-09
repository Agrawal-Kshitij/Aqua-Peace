import express from 'express';
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
} from '../controllers/product.controller.js';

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

export default router;
