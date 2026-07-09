import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      default: 'Peace Aqua',
    },
    businessPhone: {
      type: String,
      default: '+91 XXXX-XXX-XXX',
    },
    businessEmail: {
      type: String,
      default: 'hello@peaceaqua.com',
    },
    deliveryCharges: {
      type: Number,
      default: 50,
    },
    minimumOrderAmount: {
      type: Number,
      default: 500,
    },
    businessAddress: {
      type: String,
      default: 'Your Address Here',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Settings', settingsSchema);
