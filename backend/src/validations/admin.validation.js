import Joi from 'joi';

const adminValidation = {
  updateSettings: Joi.object({
    companyName: Joi.string().min(2).max(100),
    businessPhone: Joi.string().min(10).max(20),
    businessEmail: Joi.string().email(),
    deliveryCharges: Joi.number().min(0).max(10000),
    minimumOrderAmount: Joi.number().min(0).max(100000),
    businessAddress: Joi.string().min(5).max(500),
  }).min(1),
};

export default adminValidation;
