import Product from '../models/Product.js';
import ApiError from '../utils/ApiError.js';

export const createProduct = async (productData) => {
  try {
    const product = await Product.create(productData);
    return product;
  } catch (error) {
    throw error;
  }
};

export const getAllProducts = async (filters = {}, page = 1, limit = 10) => {
  try {
    const skip = (page - 1) * limit;

    // Build query filters - default to available products
    const query = filters.isAvailable !== false ? { isAvailable: true } : {};

    if (filters.bottleSize) query.bottleSize = filters.bottleSize;
    if (filters.name) {
      query.name = filters.name;
    }

    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .limit(limit)
      .skip(skip)
      .sort({ createdAt: -1 });

    return {
      products,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    };
  } catch (error) {
    throw error;
  }
};

export const getProductById = async (productId) => {
  try {
    const product = await Product.findById(productId);

    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    return product;
  } catch (error) {
    throw error;
  }
};

export const updateProduct = async (productId, updateData) => {
  try {
    const product = await Product.findByIdAndUpdate(
      productId,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    return product;
  } catch (error) {
    throw error;
  }
};

export const deleteProduct = async (productId) => {
  try {
    const product = await Product.findByIdAndUpdate(
      productId,
      { isAvailable: false },
      { new: true }
    );

    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    return product;
  } catch (error) {
    throw error;
  }
};

export const getProductsByCategory = async (category, limit = 10) => {
  try {
    const products = await Product.find({ category, isAvailable: true })
      .limit(limit)
      .sort({ createdAt: -1 });

    return products;
  } catch (error) {
    throw error;
  }
};

export const getProductsByBottleSize = async (bottleSize, limit = 10) => {
  try {
    const products = await Product.find({ bottleSize, isAvailable: true })
      .limit(limit)
      .sort({ createdAt: -1 });

    return products;
  } catch (error) {
    throw error;
  }
};

export const updateProductStock = async (productId, quantity) => {
  try {
    const product = await Product.findByIdAndUpdate(
      productId,
      { $inc: { stock: -quantity } },
      { new: true, runValidators: true }
    );

    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    if (product.stock < 0) {
      throw new ApiError(400, 'Insufficient stock');
    }

    return product;
  } catch (error) {
    throw error;
  }
};
