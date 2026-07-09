import OrderService from '../services/order.service.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';
import { validateOrderData, validateOrderStatus } from '../validations/order.validation.js';
import asyncErrorWrapper from '../middleware/asyncErrorWrapper.js';

// Create new order
export const createOrder = asyncErrorWrapper(async (req, res) => {
  const { error, value } = validateOrderData(req.body);

  if (error) {
    const errorMessages = error.details.map((detail) => detail.message);
    throw new ApiError(400, errorMessages.join(', '));
  }

  const order = await OrderService.createOrder(value);

  res.status(201).json(
    new ApiResponse(201, { order }, 'Order created successfully')
  );
});

// Get all orders
export const getAllOrders = asyncErrorWrapper(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const filters = {
    orderStatus: req.query.orderStatus,
    paymentStatus: req.query.paymentStatus,
    customerName: req.query.customerName,
    phoneNumber: req.query.phoneNumber,
    startDate: req.query.startDate,
    endDate: req.query.endDate,
  };

  // Remove undefined filters
  Object.keys(filters).forEach((key) => filters[key] === undefined && delete filters[key]);

  const result = await OrderService.getAllOrders(filters, page, limit);

  res.status(200).json(
    new ApiResponse(
      200,
      result,
      'Orders retrieved successfully'
    )
  );
});

// Get single order
export const getOrderById = asyncErrorWrapper(async (req, res) => {
  const { id } = req.params;

  const order = await OrderService.getOrderById(id);

  res.status(200).json(
    new ApiResponse(200, { order }, 'Order retrieved successfully')
  );
});

// Update order status
export const updateOrderStatus = asyncErrorWrapper(async (req, res) => {
  const { id } = req.params;
  const { error, value } = validateOrderStatus(req.body);

  if (error) {
    const errorMessages = error.details.map((detail) => detail.message);
    throw new ApiError(400, errorMessages.join(', '));
  }

  const order = await OrderService.updateOrderStatus(id, value);

  res.status(200).json(
    new ApiResponse(200, { order }, 'Order status updated successfully')
  );
});

// Delete order
export const deleteOrder = asyncErrorWrapper(async (req, res) => {
  const { id } = req.params;

  const result = await OrderService.deleteOrder(id);

  res.status(200).json(
    new ApiResponse(200, result, 'Order deleted successfully')
  );
});

// Get order summary (for dashboard)
export const getOrderSummary = asyncErrorWrapper(async (req, res) => {
  const summary = await OrderService.getOrderSummary();

  res.status(200).json(
    new ApiResponse(200, summary, 'Order summary retrieved successfully')
  );
});

export default {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  deleteOrder,
  getOrderSummary,
};
