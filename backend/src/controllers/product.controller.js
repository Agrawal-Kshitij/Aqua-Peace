import asyncErrorWrapper from '../middleware/asyncErrorWrapper.js';
import ApiResponse from '../utils/ApiResponse.js';
import ApiError from '../utils/ApiError.js';
import * as productService from '../services/product.service.js';
import productValidation from '../validations/product.validation.js';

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
  const { category, size, name, page = 1, limit = 10 } = req.query;

  const filters = {};
  if (category) filters.category = category;
  if (size) filters.size = size;
  if (name) filters.name = name;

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

  const products = await productService.getProductsByCategory(
    category,
    parseInt(limit)
  );

  res.status(200).json(
    new ApiResponse(200, products, 'Products retrieved by category')
  );
});
