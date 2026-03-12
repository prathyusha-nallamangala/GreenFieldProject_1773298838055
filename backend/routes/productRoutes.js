const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');

// @route   GET api/products
// @desc    Get all products
// @access  Public
router.get('/', getProducts);

// @route   GET api/products/:id
// @desc    Get product by ID
// @access  Public
router.get('/:id', getProductById);

// @route   POST api/products
// @desc    Create a product
// @access  Admin (would add auth middleware later)
router.post('/', createProduct);

// @route   PUT api/products/:id
// @desc    Update a product
// @access  Admin (would add auth middleware later)
router.put('/:id', updateProduct);

// @route   DELETE api/products/:id
// @desc    Delete a product
// @access  Admin (would add auth middleware later)
router.delete('/:id', deleteProduct);

module.exports = router;
