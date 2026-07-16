import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters'],
    },
    bottleSize: {
      type: String,
      required: [true, 'Bottle size is required'],
      enum: ['250ml', '500ml', '750ml', '1L', '1.5L', '2L'],
    },
    bottlesPerBox: {
      type: Number,
      required: [true, 'Bottles per box is required'],
      min: [1, 'Bottles per box must be at least 1'],
    },
    mrpPerBottle: {
      type: Number,
      required: [true, 'MRP per bottle is required'],
      min: [0, 'MRP cannot be negative'],
    },
    wholesalePrice: {
      type: Number,
      required: [true, 'Wholesale price is required'],
      min: [0, 'Wholesale price cannot be negative'],
    },
    stock: {
      type: Number,
      required: [true, 'Stock quantity is required'],
      default: 0,
      min: [0, 'Stock cannot be negative'],
    },
    image: {
      type: String,
      required: [true, 'Product image URL is required'],
    },
    // Cloudinary image fields
    cloudinary_url: {
      type: String,
      default: null,
    },
    cloudinary_public_id: {
      type: String,
      default: null,
    },
    description: {
      type: String,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Index for frequently queried fields
productSchema.index({ name: 1, bottleSize: 1 });

const Product = mongoose.model('Product', productSchema);

export default Product;
