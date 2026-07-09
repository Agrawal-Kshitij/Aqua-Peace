import Joi from 'joi';

const productValidation = {
  create: Joi.object({
    name: Joi.string().required().max(100).messages({
      'string.empty': 'Product name is required',
      'string.max': 'Product name cannot exceed 100 characters',
    }),
    bottleSize: Joi.string()
      .valid('250ml', '500ml', '750ml', '1L', '1.5L', '2L')
      .required()
      .messages({
        'any.only': 'Bottle size must be one of: 250ml, 500ml, 750ml, 1L, 1.5L, 2L',
        'string.empty': 'Bottle size is required',
      }),
    bottlesPerBox: Joi.number().positive().required().messages({
      'number.positive': 'Bottles per box must be a positive number',
      'number.base': 'Bottles per box must be a number',
      'any.required': 'Bottles per box is required',
    }),
    mrpPerBottle: Joi.number().positive().required().messages({
      'number.positive': 'MRP per bottle must be a positive number',
      'number.base': 'MRP per bottle must be a number',
      'any.required': 'MRP per bottle is required',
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
  }),

  update: Joi.object({
    name: Joi.string().max(100),
    bottleSize: Joi.string().valid('250ml', '500ml', '750ml', '1L', '1.5L', '2L'),
    bottlesPerBox: Joi.number().positive(),
    mrpPerBottle: Joi.number().positive(),
    wholesalePrice: Joi.number().positive(),
    stock: Joi.number().min(0),
    image: Joi.string().uri(),
    description: Joi.string().max(1000),
    isAvailable: Joi.boolean(),
  }).min(1),
};

export default productValidation;
