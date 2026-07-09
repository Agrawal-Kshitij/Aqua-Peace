import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide product name'],
      trim: true,
      maxlength: [100, 'Product name cannot exceed 100 characters'],
    },
    size: {
      type: String,
      required: [true, 'Please provide product size'],
      enum: ['250ml', '500ml', '750ml', '1L', '1.5L', '2L'],
    },
    packSize: {
      type: Number,
      required: [true, 'Please provide pack size (number of bottles per box)'],
      min: [1, 'Pack size must be at least 1'],
    },
    mrp: {
      type: Number,
      required: [true, 'Please provide MRP'],
      min: [0, 'MRP cannot be negative'],
    },
    wholesalePrice: {
      type: Number,
      required: [true, 'Please provide wholesale price'],
      min: [0, 'Wholesale price cannot be negative'],
    },
    stock: {
      type: Number,
      required: [true, 'Please provide stock quantity'],
      default: 0,
      min: [0, 'Stock cannot be negative'],
    },
    image: {
      type: String,
      required: [true, 'Please provide product image URL'],
    },
    description: {
      type: String,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    category: {
      type: String,
      enum: ['standard', 'premium', 'bulk'],
      default: 'standard',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Index for frequently queried fields
productSchema.index({ name: 1, size: 1 });

const Product = mongoose.model('Product', productSchema);

export default Product;
