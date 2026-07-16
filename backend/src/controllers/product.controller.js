import asyncErrorWrapper from '../middleware/asyncErrorWrapper.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';
import * as productService from '../services/product.service.js';
import productValidation from '../validations/product.validation.js';

export const uploadProductImage = asyncErrorWrapper(async (req, res) => {
  const { id } = req.params;

  if (!req.file) {
    throw new ApiError(400, 'No image file provided');
  }

  // Upload image and update product
  const product = await productService.uploadProductImage(id, req.file.buffer);

  res.status(200).json(
    new ApiResponse(200, product, 'Product image uploaded successfully')
  );
});

export const createProduct = asyncErrorWrapper(async (req, res) => {
  // Validate input
  const { error, value } = productValidation.create.validate(req.body);

  if (error) {
    throw new ApiError(
      400,
      error.details.map((detail) => detail.message).join(', ')
    );
  }

  // Create product
  const product = await productService.createProduct(value);

  res.status(201).json(
    new ApiResponse(201, product, 'Product created successfully')
  );
});

export const getAllProducts = asyncErrorWrapper(async (req, res) => {
  const { bottleSize, name, page = 1, limit = 10 } = req.query;

  const filters = { isAvailable: true };
  if (bottleSize) filters.bottleSize = bottleSize;
  if (name) filters.name = { $regex: name, $options: 'i' };

  const data = await productService.getAllProducts(
    filters,
    parseInt(page),
    parseInt(limit)
  );

  res.status(200).json(
    new ApiResponse(200, data, 'Products retrieved successfully')
  );
});

export const getProductById = asyncErrorWrapper(async (req, res) => {
  const { id } = req.params;

  const product = await productService.getProductById(id);

  res.status(200).json(
    new ApiResponse(200, product, 'Product retrieved successfully')
  );
});

export const updateProduct = asyncErrorWrapper(async (req, res) => {
  const { id } = req.params;

  // Validate input
  const { error, value } = productValidation.update.validate(req.body);

  if (error) {
    throw new ApiError(
      400,
      error.details.map((detail) => detail.message).join(', ')
    );
  }

  // Update product
  const product = await productService.updateProduct(id, value);

  res.status(200).json(
    new ApiResponse(200, product, 'Product updated successfully')
  );
});

export const deleteProduct = asyncErrorWrapper(async (req, res) => {
  const { id } = req.params;

  await productService.deleteProduct(id);

  res.status(200).json(
    new ApiResponse(200, null, 'Product deleted successfully')
  );
});

export const getProductsByCategory = asyncErrorWrapper(async (req, res) => {
  const { category } = req.params;
  const { limit = 10 } = req.query;

  // Map category to bottle size for backward compatibility
  const bottleSizeMap = {
    small: '500ml',
    medium: '1L',
    large: '1.5L',
  };

  const bottleSize = bottleSizeMap[category] || category;

  const products = await productService.getProductsByBottleSize(
    bottleSize,
    parseInt(limit)
  );

  res.status(200).json(
    new ApiResponse(200, products, 'Products retrieved by bottle size')
  );
});
