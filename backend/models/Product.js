const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
    min: 0,
  },
  dimensions: {
    type: String, // e.g., 'W 150cm x D 80cm x H 75cm'
  },
  materials: {
    type: [String], // e.g., ['Oak', 'Leather']
    default: [],
  },
  images: {
    type: [String], // URLs to product images
    default: [],
  },
  category: {
    type: String,
    enum: ['Living Room', 'Bedroom', 'Dining Room', 'Office', 'Outdoor', 'Decor', 'Other'],
    default: 'Other',
  },
  style: {
    type: String,
    enum: ['Modern', 'Traditional', 'Minimalist', 'Industrial', 'Bohemian', 'Rustic', 'Coastal', 'Scandinavian', 'Other'],
    default: 'Other'
  },
  color: {
    type: String,
  },
  stock: {
    type: Number,
    required: true,
    min: 0,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Product', ProductSchema);
