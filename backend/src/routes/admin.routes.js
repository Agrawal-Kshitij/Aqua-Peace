import express from 'express';
import * as adminController from '../controllers/admin.controller.js';

const router = express.Router();

// Dashboard
router.get('/dashboard', adminController.getDashboardStats);

// Orders
router.get('/orders', adminController.getAllOrdersAdmin);

// Products
router.get('/products', adminController.getAllProductsAdmin);

// Settings
router.get('/settings', adminController.getSettings);
router.patch('/settings', adminController.updateSettings);

export default router;
