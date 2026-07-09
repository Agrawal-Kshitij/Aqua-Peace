/**
 * Seed Script - Populate MongoDB with initial product data
 * Run with: node src/scripts/seed.js
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/peace-aqua';

const seedProducts = [
  {
    name: 'Peace Aqua 500ml Box',
    bottleSize: '500ml',
    bottlesPerBox: 24,
    mrpPerBottle: 40,
    wholesalePrice: 299,
    stock: 100,
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop',
    description: 'Premium packaged drinking water - 500ml bottles, pack of 24. Pure, clean, and refreshing water perfect for daily consumption.',
    isAvailable: true,
  },
  {
    name: 'Peace Aqua 1L Box',
    bottleSize: '1L',
    bottlesPerBox: 24,
    mrpPerBottle: 60,
    wholesalePrice: 399,
    stock: 100,
    image: 'https://images.unsplash.com/photo-1590080876-8a4d6d434b08?w=400&h=400&fit=crop',
    description: 'Premium packaged drinking water - 1L bottles, pack of 24. Perfect for offices, events, and bulk requirements with superior quality assurance.',
    isAvailable: true,
  },
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✓ Connected to MongoDB');

    // Clear existing products
    console.log('🔄 Clearing existing products...');
    const deleteResult = await Product.deleteMany({});
    console.log(`✓ Deleted ${deleteResult.deletedCount} existing products`);

    // Insert seed products
    console.log('🔄 Seeding products...');
    const insertedProducts = await Product.insertMany(seedProducts);
    console.log(`✓ Successfully seeded ${insertedProducts.length} products`);

    // Display inserted products
    console.log('\n📦 Seeded Products:');
    insertedProducts.forEach((product, index) => {
      console.log(`\n${index + 1}. ${product.name}`);
      console.log(`   - Bottle Size: ${product.bottleSize}`);
      console.log(`   - Bottles per Box: ${product.bottlesPerBox}`);
      console.log(`   - MRP per Bottle: ₹${product.mrpPerBottle}`);
      console.log(`   - Wholesale Price: ₹${product.wholesalePrice}`);
      console.log(`   - Stock: ${product.stock} boxes`);
      console.log(`   - Available: ${product.isAvailable ? 'Yes' : 'No'}`);
      console.log(`   - ID: ${product._id}`);
    });

    // Verify data
    console.log('\n✓ Seed script completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seed script failed:', error.message);
    if (error.errors) {
      Object.values(error.errors).forEach(err => {
        console.error(`  - ${err.message}`);
      });
    }
    process.exit(1);
  }
}

seedDatabase();
