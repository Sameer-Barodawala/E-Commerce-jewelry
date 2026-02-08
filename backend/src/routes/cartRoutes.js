const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { validateAddToCart, validateUpdateQuantity, validate } = require('../middlewares/validator');

// GET /api/cart - Get cart
router.get('/', cartController.getCart);

// POST /api/cart - Add item to cart (with validation)
router.post(
  '/',
  validateAddToCart,
  validate,
  cartController.addToCart
);

// PUT /api/cart/:productId - Update cart item quantity (with validation)
router.put(
  '/:productId',
  validateUpdateQuantity,
  validate,
  cartController.updateCartItem
);

// DELETE /api/cart/:productId - Remove item from cart
router.delete('/:productId', cartController.removeFromCart);

// DELETE /api/cart - Clear entire cart (MUST COME AFTER /:productId routes)

router.delete('/clear', cartController.clearCart);

module.exports = router;