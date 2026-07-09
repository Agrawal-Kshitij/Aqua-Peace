import express from 'express';
import * as orderController from '../controllers/order.controller.js';

const router = express.Router();

// Public Routes
// Create new order (guest checkout)
router.post('/', orderController.createOrder);

// Get all orders (admin)
router.get('/', orderController.getAllOrders);

// Get order summary (admin dashboard)
router.get('/summary/dashboard', orderController.getOrderSummary);

// Get single order by ID
router.get('/:id', orderController.getOrderById);

// Admin Routes
// Update order status
router.patch('/:id/status', orderController.updateOrderStatus);

// Delete order
router.delete('/:id', orderController.deleteOrder);

export default router;
