import Order from '../models/Order.js';
import Product from '../models/Product.js';
import Settings from '../models/Settings.js';
import ApiError from '../utils/ApiError.js';

// Get dashboard statistics
export const getDashboardStats = async () => {
  try {
    const totalOrders = await Order.countDocuments();
    const pendingOrders = await Order.countDocuments({ orderStatus: 'Pending' });
    const deliveredOrders = await Order.countDocuments({
      orderStatus: 'Delivered',
    });
    const cancelledOrders = await Order.countDocuments({
      orderStatus: 'Cancelled',
    });

    // Calculate total revenue (from delivered orders)
    const revenueData = await Order.aggregate([
      { $match: { orderStatus: 'Delivered' } },
      { $group: { _id: null, totalRevenue: { $sum: '$totalAmount' } } },
    ]);

    const totalRevenue =
      revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

    // Today's orders
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const todaysOrders = await Order.countDocuments({
      createdAt: { $gte: todayStart, $lte: todayEnd },
    });

    // Latest 5 orders
    const latestOrders = await Order.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select(
        'customerName totalAmount orderStatus paymentMethod createdAt _id'
      );

    return {
      totalOrders,
      pendingOrders,
      deliveredOrders,
      cancelledOrders,
      totalRevenue,
      todaysOrders,
      latestOrders,
    };
  } catch (error) {
    throw new ApiError(500, 'Failed to get dashboard statistics');
  }
};

// Get all orders (admin view)
export const getAllOrdersAdmin = async (filters, page, limit, sortBy) => {
  try {
    const skip = (page - 1) * limit;

    const orders = await Order.find(filters)
      .sort(sortBy)
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Order.countDocuments(filters);

    return {
      orders,
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    };
  } catch (error) {
    throw new ApiError(500, 'Failed to retrieve orders');
  }
};

// Get all products (admin view)
export const getAllProductsAdmin = async (page, limit) => {
  try {
    const skip = (page - 1) * limit;

    const products = await Product.find()
      .skip(skip)
      .limit(limit)
      .lean();

    const total = await Product.countDocuments();

    return {
      products,
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    };
  } catch (error) {
    throw new ApiError(500, 'Failed to retrieve products');
  }
};

// Update settings
export const updateSettings = async (settingsData) => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = new Settings(settingsData);
    } else {
      Object.assign(settings, settingsData);
    }

    await settings.save();
    return settings;
  } catch (error) {
    throw new ApiError(500, 'Failed to update settings');
  }
};

// Get settings
export const getSettings = async () => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = new Settings({
        companyName: 'Peace Aqua',
        businessPhone: '+91 XXXX-XXX-XXX',
        businessEmail: 'hello@peaceaqua.com',
        deliveryCharges: 50,
        minimumOrderAmount: 500,
        businessAddress: 'Your Address Here',
      });
      await settings.save();
    }

    return settings;
  } catch (error) {
    throw new ApiError(500, 'Failed to retrieve settings');
  }
};
