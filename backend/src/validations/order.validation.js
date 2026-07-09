import Joi from 'joi';

// Create Order validation
export const createOrderSchema = Joi.object({
  customerName: Joi.string()
    .required()
    .min(2)
    .max(100)
    .messages({
      'string.empty': 'Customer name is required',
      'string.min': 'Customer name must be at least 2 characters',
      'string.max': 'Customer name cannot exceed 100 characters',
    }),

  phoneNumber: Joi.string()
    .required()
    .pattern(/^[0-9]{10}$/)
    .messages({
      'string.empty': 'Phone number is required',
      'string.pattern.base': 'Please provide a valid 10-digit phone number',
    }),

  email: Joi.string()
    .email()
    .optional()
    .allow('')
    .messages({
      'string.email': 'Please provide a valid email address',
    }),

  address: Joi.string()
    .required()
    .min(5)
    .max(200)
    .messages({
      'string.empty': 'Address is required',
      'string.min': 'Address must be at least 5 characters',
      'string.max': 'Address cannot exceed 200 characters',
    }),

  city: Joi.string()
    .required()
    .min(2)
    .max(50)
    .messages({
      'string.empty': 'City is required',
      'string.min': 'City must be at least 2 characters',
      'string.max': 'City cannot exceed 50 characters',
    }),

  state: Joi.string()
    .required()
    .min(2)
    .max(50)
    .messages({
      'string.empty': 'State is required',
      'string.min': 'State must be at least 2 characters',
      'string.max': 'State cannot exceed 50 characters',
    }),

  pincode: Joi.string()
    .required()
    .pattern(/^[0-9]{6}$/)
    .messages({
      'string.empty': 'Pincode is required',
      'string.pattern.base': 'Please provide a valid 6-digit pincode',
    }),

  landmark: Joi.string()
    .optional()
    .allow('')
    .max(100)
    .messages({
      'string.max': 'Landmark cannot exceed 100 characters',
    }),

  items: Joi.array()
    .required()
    .min(1)
    .items(
      Joi.object({
        productId: Joi.string()
          .required()
          .messages({
            'string.empty': 'Product ID is required',
          }),
        productName: Joi.string()
          .required()
          .messages({
            'string.empty': 'Product name is required',
          }),
        bottleSize: Joi.string()
          .required()
          .valid('250ml', '500ml', '750ml', '1L', '1.5L', '2L')
          .messages({
            'any.only': 'Invalid bottle size',
          }),
        bottlesPerBox: Joi.number()
          .required()
          .min(1)
          .messages({
            'number.min': 'Bottles per box must be at least 1',
          }),
        quantity: Joi.number()
          .required()
          .min(1)
          .messages({
            'number.min': 'Quantity must be at least 1',
          }),
        pricePerBox: Joi.number()
          .required()
          .min(0)
          .messages({
            'number.min': 'Price cannot be negative',
          }),
        subtotal: Joi.number()
          .required()
          .min(0)
          .messages({
            'number.min': 'Subtotal cannot be negative',
          }),
      })
    )
    .messages({
      'array.min': 'Order must have at least one item',
    }),

  totalAmount: Joi.number()
    .required()
    .min(0)
    .messages({
      'number.min': 'Total amount cannot be negative',
    }),

  paymentMethod: Joi.string()
    .valid('Cash on Delivery')
    .default('Cash on Delivery')
    .messages({
      'any.only': 'Invalid payment method',
    }),
});

// Update Order Status validation
export const updateOrderStatusSchema = Joi.object({
  orderStatus: Joi.string()
    .required()
    .valid('Pending', 'Confirmed', 'Preparing', 'Out For Delivery', 'Delivered', 'Cancelled')
    .messages({
      'any.only': 'Invalid order status',
    }),

  notes: Joi.string()
    .optional()
    .allow('')
    .max(500)
    .messages({
      'string.max': 'Notes cannot exceed 500 characters',
    }),
});

// Helper function to validate
export const validateOrderData = (data) => {
  return createOrderSchema.validate(data, { abortEarly: false });
};

export const validateOrderStatus = (data) => {
  return updateOrderStatusSchema.validate(data, { abortEarly: false });
};
