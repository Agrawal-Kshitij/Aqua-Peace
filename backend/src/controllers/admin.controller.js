import asyncErrorWrapper from '../middleware/asyncErrorWrapper.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';
import * as adminService from '../services/admin.service.js';
import adminValidation from '../validations/admin.validation.js';

// Dashboard Statistics
export const getDashboardStats = asyncErrorWrapper(async (req, res) => {
  const stats = await adminService.getDashboardStats();

  res.status(200).json(
    new ApiResponse(200, stats, 'Dashboard statistics retrieved successfully')
  );
});

// Get all orders (admin view - includes all statuses)
export const getAllOrdersAdmin = asyncErrorWrapper(async (req, res) => {
  const { status, page = 1, limit = 20, sortBy = '-createdAt' } = req.query;

  const filters = {};
  if (status) filters.orderStatus = status;

  const data = await adminService.getAllOrdersAdmin(
    filters,
    parseInt(page),
    parseInt(limit),
    sortBy
  );

  res.status(200).json(
    new ApiResponse(200, data, 'Orders retrieved successfully')
  );
});

// Get all products (admin view)
export const getAllProductsAdmin = asyncErrorWrapper(async (req, res) => {
  const { page = 1, limit = 20 } = req.query;

  const data = await adminService.getAllProductsAdmin(
    parseInt(page),
    parseInt(limit)
  );

  res.status(200).json(
    new ApiResponse(200, data, 'Products retrieved successfully')
  );
});

// Update settings
export const updateSettings = asyncErrorWrapper(async (req, res) => {
  const { error, value } = adminValidation.updateSettings.validate(req.body);

  if (error) {
    throw new ApiError(
      400,
      error.details.map((detail) => detail.message).join(', ')
    );
  }

  const settings = await adminService.updateSettings(value);

  res.status(200).json(
    new ApiResponse(200, settings, 'Settings updated successfully')
  );
});

// Get settings
export const getSettings = asyncErrorWrapper(async (req, res) => {
  const settings = await adminService.getSettings();

  res.status(200).json(
    new ApiResponse(200, settings, 'Settings retrieved successfully')
  );
});
