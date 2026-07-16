import Product from '../models/Product.js';
import ApiError from '../utils/ApiError.js';
import { uploadImageToCloudinary, deleteImageFromCloudinary } from '../utils/cloudinaryHelper.js';

export const createProduct = async (productData) => {
  try {
    const product = await Product.create(productData);
    return product;
  } catch (error) {
    throw error;
  }
};

export const uploadProductImage = async (productId, fileBuffer) => {
  try {
    if (!fileBuffer) {
      throw new ApiError(400, 'No image file provided');
    }

    // Get existing product to check for old image
    const product = await Product.findById(productId);
    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    // Upload new image to Cloudinary
    const uploadResult = await uploadImageToCloudinary(fileBuffer, 'peace-aqua/products');

    // Delete old image if it exists
    if (product.cloudinary_public_id) {
      await deleteImageFromCloudinary(product.cloudinary_public_id);
    }

    // Update product with new image URLs
    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      {
        image: uploadResult.secure_url,
        cloudinary_url: uploadResult.secure_url,
        cloudinary_public_id: uploadResult.public_id,
      },
      { new: true }
    );

    return updatedProduct;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, 'Failed to upload image: ' + error.message);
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
    const product = await Product.findById(productId);

    if (!product) {
      throw new ApiError(404, 'Product not found');
    }

    // Delete image from Cloudinary if it exists
    if (product.cloudinary_public_id) {
      await deleteImageFromCloudinary(product.cloudinary_public_id);
    }

    // Mark product as unavailable (soft delete)
    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      { isAvailable: false },
      { new: true }
    );

    return updatedProduct;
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
