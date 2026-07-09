import Order from '../models/Order.js';
import ApiError from '../utils/ApiError.js';

export class OrderService {
  // Create new order
  static async createOrder(orderData) {
    try {
      const order = new Order(orderData);
      await order.save();
      return order;
    } catch (error) {
      throw new ApiError(400, error.message || 'Failed to create order');
    }
  }

  // Get all orders with filtering and pagination
  static async getAllOrders(filters = {}, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const query = {};

      // Filter by order status if provided
      if (filters.orderStatus) {
        query.orderStatus = filters.orderStatus;
      }

      // Filter by payment status if provided
      if (filters.paymentStatus) {
        query.paymentStatus = filters.paymentStatus;
      }

      // Filter by customer name (partial match)
      if (filters.customerName) {
        query.customerName = { $regex: filters.customerName, $options: 'i' };
      }

      // Filter by phone number
      if (filters.phoneNumber) {
        query.phoneNumber = filters.phoneNumber;
      }

      // Filter by date range
      if (filters.startDate || filters.endDate) {
        query.createdAt = {};
        if (filters.startDate) {
          query.createdAt.$gte = new Date(filters.startDate);
        }
        if (filters.endDate) {
          query.createdAt.$lte = new Date(filters.endDate);
        }
      }

      const orders = await Order.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate('items.productId', 'name bottleSize wholesalePrice');

      const totalOrders = await Order.countDocuments(query);
      const totalPages = Math.ceil(totalOrders / limit);

      return {
        orders,
        pagination: {
          currentPage: page,
          totalPages,
          totalOrders,
          limit,
        },
      };
    } catch (error) {
      throw new ApiError(500, 'Failed to fetch orders');
    }
  }

  // Get single order by ID
  static async getOrderById(orderId) {
    try {
      const order = await Order.findById(orderId).populate(
        'items.productId',
        'name bottleSize wholesalePrice image'
      );

      if (!order) {
        throw new ApiError(404, 'Order not found');
      }

      return order;
    } catch (error) {
      if (error.message === 'Order not found') throw error;
      throw new ApiError(400, 'Invalid order ID');
    }
  }

  // Update order status
  static async updateOrderStatus(orderId, statusData) {
    try {
      const order = await Order.findById(orderId);

      if (!order) {
        throw new ApiError(404, 'Order not found');
      }

      // Validate status transition
      const validTransitions = {
        Pending: ['Confirmed', 'Cancelled'],
        Confirmed: ['Preparing', 'Cancelled'],
        Preparing: ['Out For Delivery', 'Cancelled'],
        'Out For Delivery': ['Delivered', 'Cancelled'],
        Delivered: [],
        Cancelled: [],
      };

      const currentStatus = order.orderStatus;
      const newStatus = statusData.orderStatus;

      if (!validTransitions[currentStatus]?.includes(newStatus)) {
        if (newStatus !== currentStatus) {
          throw new ApiError(
            400,
            `Cannot transition from ${currentStatus} to ${newStatus}`
          );
        }
      }

      order.orderStatus = newStatus;
      if (statusData.notes) {
        order.notes = statusData.notes;
      }

      // Auto-complete payment when order is delivered
      if (newStatus === 'Delivered' && order.paymentMethod === 'Cash on Delivery') {
        order.paymentStatus = 'Completed';
      }

      await order.save();
      return order;
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError(400, error.message || 'Failed to update order status');
    }
  }

  // Delete order
  static async deleteOrder(orderId) {
    try {
      const order = await Order.findByIdAndDelete(orderId);

      if (!order) {
        throw new ApiError(404, 'Order not found');
      }

      return { message: 'Order deleted successfully', deletedOrder: order };
    } catch (error) {
      if (error instanceof ApiError) throw error;
      throw new ApiError(400, 'Invalid order ID');
    }
  }

  // Get order summary (statistics)
  static async getOrderSummary() {
    try {
      const totalOrders = await Order.countDocuments();
      const totalRevenue = await Order.aggregate([
        {
          $group: {
            _id: null,
            totalAmount: { $sum: '$totalAmount' },
          },
        },
      ]);

      const ordersByStatus = await Order.aggregate([
        {
          $group: {
            _id: '$orderStatus',
            count: { $sum: 1 },
          },
        },
      ]);

      const recentOrders = await Order.find()
        .sort({ createdAt: -1 })
        .limit(5);

      return {
        totalOrders,
        totalRevenue: totalRevenue[0]?.totalAmount || 0,
        ordersByStatus,
        recentOrders,
      };
    } catch (error) {
      throw new ApiError(500, 'Failed to fetch order summary');
    }
  }
}

export default OrderService;
