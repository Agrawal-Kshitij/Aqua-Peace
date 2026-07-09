import Joi from 'joi';

const productValidation = {
  create: Joi.object({
    name: Joi.string().required().max(100).messages({
      'string.empty': 'Product name is required',
      'string.max': 'Product name cannot exceed 100 characters',
    }),
    size: Joi.string()
      .valid('250ml', '500ml', '750ml', '1L', '1.5L', '2L')
      .required()
      .messages({
        'any.only': 'Size must be one of: 250ml, 500ml, 750ml, 1L, 1.5L, 2L',
        'string.empty': 'Size is required',
      }),
    packSize: Joi.number().positive().required().messages({
      'number.positive': 'Pack size must be a positive number',
      'number.base': 'Pack size must be a number',
      'any.required': 'Pack size is required',
    }),
    mrp: Joi.number().positive().required().messages({
      'number.positive': 'MRP must be a positive number',
      'number.base': 'MRP must be a number',
      'any.required': 'MRP is required',
    }),
    wholesalePrice: Joi.number().positive().required().messages({
      'number.positive': 'Wholesale price must be a positive number',
      'number.base': 'Wholesale price must be a number',
      'any.required': 'Wholesale price is required',
    }),
    stock: Joi.number().min(0).required().messages({
      'number.min': 'Stock cannot be negative',
      'number.base': 'Stock must be a number',
      'any.required': 'Stock is required',
    }),
    image: Joi.string().uri().required().messages({
      'string.uri': 'Image must be a valid URL',
      'string.empty': 'Image URL is required',
    }),
    description: Joi.string().max(1000).messages({
      'string.max': 'Description cannot exceed 1000 characters',
    }),
    category: Joi.string()
      .valid('standard', 'premium', 'bulk')
      .messages({
        'any.only': 'Category must be one of: standard, premium, bulk',
      }),
  }),

  update: Joi.object({
    name: Joi.string().max(100),
    size: Joi.string().valid('250ml', '500ml', '750ml', '1L', '1.5L', '2L'),
    packSize: Joi.number().positive(),
    mrp: Joi.number().positive(),
    wholesalePrice: Joi.number().positive(),
    stock: Joi.number().min(0),
    image: Joi.string().uri(),
    description: Joi.string().max(1000),
    category: Joi.string().valid('standard', 'premium', 'bulk'),
    isActive: Joi.boolean(),
  }).min(1),
};

export default productValidation;
