const mongoose = require("mongoose");
const Product = require("./models/Product");
require("dotenv").config();

const sampleProducts = [
  {
    name: "Wireless Bluetooth Headphones",
    price: "2999",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=400&fit=crop",
    description: "Premium wireless headphones with noise cancellation and 30-hour battery life.",
    category: "Audio"
  },
  {
    name: "Gaming Mechanical Keyboard",
    price: "4999",
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=500&h=400&fit=crop",
    description: "RGB backlit mechanical keyboard with blue switches, perfect for gaming.",
    category: "Accessories"
  },
  {
    name: "4K Webcam",
    price: "8999",
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=500&h=400&fit=crop",
    description: "Ultra HD 4K webcam with auto-focus and built-in microphone.",
    category: "Electronics"
  },
  {
    name: "Portable SSD 1TB",
    price: "12999",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=500&h=400&fit=crop",
    description: "High-speed portable SSD with USB-C connectivity and 1TB storage.",
    category: "Storage"
  },
  {
    name: "Wireless Gaming Mouse",
    price: "3499",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&h=400&fit=crop",
    description: "Precision wireless gaming mouse with customizable RGB lighting.",
    category: "Accessories"
  },
  {
    name: "27-inch 4K Monitor",
    price: "24999",
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&h=400&fit=crop",
    description: "Professional 4K monitor with HDR support and USB-C connectivity.",
    category: "Electronics"
  },
  {
    name: "Power Bank 20000mAh",
    price: "1999",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=400&fit=crop",
    description: "High-capacity power bank with fast charging and multiple ports.",
    category: "Accessories"
  },
  {
    name: "Bluetooth Speaker",
    price: "5999",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=400&fit=crop",
    description: "Waterproof Bluetooth speaker with 360-degree sound and 24-hour battery.",
    category: "Audio"
  },
  {
    name: "iPad Pro 12.9",
    price: "89999",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500&h=400&fit=crop",
    description: "Latest iPad Pro with M2 chip and Liquid Retina XDR display.",
    category: "Electronics"
  },
  {
    name: "AirPods Pro",
    price: "24999",
    image: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&h=400&fit=crop",
    description: "Active noise cancellation wireless earbuds with spatial audio.",
    category: "Audio"
  }
];

async function seedProducts() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/ecommerce");
    console.log("Connected to MongoDB");
    
    await Product.deleteMany({});
    console.log("Cleared existing products");
    
    await Product.insertMany(sampleProducts);
    console.log("Sample products added successfully!");
    
    process.exit(0);
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  }
}

seedProducts();