
const { body, validationResult } = require('express-validator');

// Validation rules for adding items to cart
const validateAddToCart = [
  body('productId')
    .trim()
    .notEmpty()
    .withMessage('Product ID is required')
    .isString()
    .withMessage('Product ID must be a string'),
  
  body('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer'),
  
  body('name')
    .optional()
    .trim()
    .isString()
    .withMessage('Name must be a string'),
  
  body('price')
    .optional()
    .isNumeric()
    .withMessage('Price must be a number'),
  
  body('image')
    .optional()
    .trim()
    .isString()
    .withMessage('Image must be a string')
];

// Validation rules for updating cart item quantity
const validateUpdateQuantity = [
  body('quantity')
    .notEmpty()
    .withMessage('Quantity is required')
    .isInt({ min: 0 })
    .withMessage('Quantity must be a non-negative integer')
];

// Middleware to check validation results
const validate = (req, res, next) => {
  const errors = validationResult(req);
  
  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: 'error',
      message: 'Validation failed',
      errors: errors.array().map(err => ({
        field: err.path,
        message: err.msg
      }))
    });
  }
  
  next();
};

module.exports = {
  validateAddToCart,
  validateUpdateQuantity,
  validate
};