import express from 'express';
import * as orderController from '../controllers/order.controller.js';
import { authMiddleware, adminMiddleware } from '../middleware/auth.middleware.js';

const router = express.Router();

// Public Routes
// Create new order (guest checkout)
router.post('/', orderController.createOrder);

// Protected Routes (require authentication)
// Get single order by ID (users can view their orders by ID)
router.get('/:id', authMiddleware, orderController.getOrderById);

// Admin Routes (all require authentication and admin role)
// Get all orders (admin only)
router.get('/', authMiddleware, adminMiddleware, orderController.getAllOrders);

// Get order summary (admin dashboard)
router.get('/summary/dashboard', authMiddleware, adminMiddleware, orderController.getOrderSummary);

// Update order status (admin only)
router.patch('/:id/status', authMiddleware, adminMiddleware, orderController.updateOrderStatus);

// Delete order (admin only)
router.delete('/:id', authMiddleware, adminMiddleware, orderController.deleteOrder);

export default router;
