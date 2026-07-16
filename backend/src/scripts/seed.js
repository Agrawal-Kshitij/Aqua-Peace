/**
 * Seed Script - Populate MongoDB with initial product and user data
 * Run with: node src/scripts/seed.js
 */

import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import User from '../models/User.js';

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

const seedUsers = [
  {
    fullName: 'Admin User',
    email: 'admin@peaceaqua.com',
    phoneNumber: '9876543210',
    password: 'Admin@123',
    role: 'admin',
    isActive: true,
    isEmailVerified: true,
  },
  {
    fullName: 'Test User',
    email: 'user@peaceaqua.com',
    phoneNumber: '9123456789',
    password: 'User@123',
    role: 'customer',
    isActive: true,
    isEmailVerified: true,
  },
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    console.log('🔄 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    console.log('🔄 Clearing existing data...');
    const deletedProducts = await Product.deleteMany({});
    const deletedUsers = await User.deleteMany({});
    console.log(`✓ Deleted ${deletedProducts.deletedCount} products and ${deletedUsers.deletedCount} users`);

    // Insert seed products
    console.log('🔄 Seeding products...');
    const insertedProducts = await Product.insertMany(seedProducts);
    console.log(`✓ Successfully seeded ${insertedProducts.length} products`);

    // Insert seed users
    console.log('🔄 Seeding users...');
    const insertedUsers = await User.insertMany(seedUsers);
    console.log(`✓ Successfully seeded ${insertedUsers.length} users`);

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

    // Display inserted users
    console.log('\n👥 Seeded Users:');
    insertedUsers.forEach((user, index) => {
      console.log(`\n${index + 1}. ${user.fullName}`);
      console.log(`   - Email: ${user.email}`);
      console.log(`   - Phone: ${user.phoneNumber}`);
      console.log(`   - Role: ${user.role}`);
      console.log(`   - Status: ${user.isActive ? 'Active' : 'Inactive'}`);
      console.log(`   - Email Verified: ${user.isEmailVerified ? 'Yes' : 'No'}`);
      console.log(`   - ID: ${user._id}`);
    });

    console.log('\n🔐 Test Credentials:');
    console.log('\n📧 Admin Account:');
    console.log('   Email: admin@peaceaqua.com');
    console.log('   Password: Admin@123');
    console.log('\n👤 Regular User Account:');
    console.log('   Email: user@peaceaqua.com');
    console.log('   Password: User@123');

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
