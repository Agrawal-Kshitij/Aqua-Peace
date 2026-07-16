import Joi from 'joi';

const authValidation = {
  signup: Joi.object({
    fullName: Joi.string()
      .min(2)
      .max(100)
      .required()
      .messages({
        'string.empty': 'Full name is required',
        'string.min': 'Full name must be at least 2 characters',
      }),
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.empty': 'Email is required',
        'string.email': 'Please provide a valid email',
      }),
    phoneNumber: Joi.string()
      .pattern(/^[0-9]{10}$/)
      .required()
      .messages({
        'string.pattern.base': 'Phone number must be 10 digits',
        'string.empty': 'Phone number is required',
      }),
    password: Joi.string()
      .min(6)
      .required()
      .messages({
        'string.min': 'Password must be at least 6 characters',
        'string.empty': 'Password is required',
      }),
    confirmPassword: Joi.string()
      .valid(Joi.ref('password'))
      .required()
      .messages({
        'any.only': 'Passwords do not match',
      }),
  }).unknown(false),

  login: Joi.object({
    email: Joi.string()
      .email()
      .required()
      .messages({
        'string.empty': 'Email is required',
        'string.email': 'Please provide a valid email',
      }),
    password: Joi.string()
      .required()
      .messages({
        'string.empty': 'Password is required',
      }),
  }).unknown(false),

  updateProfile: Joi.object({
    fullName: Joi.string().min(2).max(100),
    phoneNumber: Joi.string().pattern(/^[0-9]{10}$/),
    address: Joi.string().max(500),
    city: Joi.string().max(100),
    state: Joi.string().max(100),
    pincode: Joi.string().pattern(/^[0-9]{6}$/),
  }).min(1),
};

export default authValidation;
