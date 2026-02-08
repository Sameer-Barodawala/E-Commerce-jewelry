const productService = require('../services/productService');
const asyncHandler = require('../middlewares/asyncHandler');
const { sendSuccess } = require('../utils/responseHandler');

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getAllProducts = asyncHandler(async (req, res) => {
  const products = await productService.getAllProducts();
  
  sendSuccess(res, 200, { products }, 'Products retrieved successfully');
});

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const product = await productService.getProductById(id);
  
  sendSuccess(res, 200, { product }, 'Product retrieved successfully');
});

module.exports = {
  getAllProducts,
  getProductById
};