const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/userModel');
const Product = require('./models/productModel');

dotenv.config();

const seed = async () => {
  try {
    await connectDB();

    // Create admin user if not exists
    const adminEmail = 'admin@example.com';
    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      const salt = await bcrypt.genSalt(10);
      const hashed = await bcrypt.hash('Admin@123', salt);
      admin = await User.create({
        name: 'Admin',
        email: adminEmail,
        password: hashed,
        role: 'admin',
      });
      console.log('Admin user created:', adminEmail);
    } else {
      console.log('Admin user already exists:', adminEmail);
    }

    // Sample products with actual product images
    const sampleProducts = [
      {
        name: 'Wireless Headphones',
        description: 'High quality wireless headphones with noise cancellation.',
        price: 99.99,
        category: 'Electronics',
        imageUrl: '/images/headphones.jpg',
        stock: 50,
      },
      {
        name: 'Professional Laptop',
        description: 'Powerful laptop for professionals and developers.',
        price: 1299.99,
        category: 'Electronics',
        imageUrl: '/images/laptop.jpg',
        stock: 15,
      },
      {
        name: 'Smart Watch',
        description: 'Feature-rich smartwatch with health tracking.',
        price: 199.99,
        category: 'Electronics',
        imageUrl: '/images/smartwatch.jpg',
        stock: 40,
      },
      {
        name: 'Portable Speaker',
        description: 'High-quality portable bluetooth speaker.',
        price: 49.99,
        category: 'Electronics',
        imageUrl: '/images/speaker.jpg',
        stock: 75,
      },
    ];

    // Insert sample products if collection empty
    await Product.deleteMany({}); // Clear existing products
    await Product.insertMany(sampleProducts);
    console.log('Sample products inserted.');

    console.log('Seeding completed.');
    process.exit();
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seed();
