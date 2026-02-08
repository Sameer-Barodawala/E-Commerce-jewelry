const cartService = require('../services/cartService');
const asyncHandler = require('../middlewares/asyncHandler');
const { sendSuccess } = require('../utils/responseHandler');
const AppError = require('../utils/AppError');

// Helper function to get or create session ID
const getSessionId = (req) => {
  let sessionId = req.headers['x-session-id'];
  
  console.log('🔍 [Cart Controller] Session ID from headers:', sessionId);
  
  if (!sessionId) {
    sessionId = cartService.generateSessionId();
    console.log('🆕 [Cart Controller] Generated new session ID:', sessionId);
  }
  
  return sessionId;
};

// @desc    Get cart
// @route   GET /api/cart
// @access  Public
const getCart = asyncHandler(async (req, res) => {
  console.log('📥 [GET /api/cart] Request received');
  
  const sessionId = getSessionId(req);
  console.log('🔵 [GET /api/cart] Using session ID:', sessionId);
  
  const cart = await cartService.getCart(sessionId);
  console.log('✅ [GET /api/cart] Cart retrieved:', cart);
  
  res.setHeader('X-Session-Id', sessionId);
  sendSuccess(res, 200, { cart, sessionId }, 'Cart retrieved successfully');
});

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Public
const addToCart = asyncHandler(async (req, res) => {
  console.log('📥 [POST /api/cart] Request received');
  console.log('📦 [POST /api/cart] Request body:', req.body);
  
  const sessionId = getSessionId(req);
  const { productId, quantity, name, price, image } = req.body;
  
  console.log('🔵 [POST /api/cart] Session ID:', sessionId);
  console.log('🔵 [POST /api/cart] Product details:', { productId, quantity, name, price });
  
  if (!productId || !quantity) {
    console.error('❌ [POST /api/cart] Missing required fields');
    throw new AppError('Product ID and quantity are required', 400);
  }
  
  const productData = { name, price, image };
  
  const cart = await cartService.addToCart(
    sessionId,
    productId,
    parseInt(quantity),
    productData
  );
  console.log("Product ID received:", req.body.productId);

  
  console.log('✅ [POST /api/cart] Item added, cart updated:', cart);
  
  res.setHeader('X-Session-Id', sessionId);
  sendSuccess(res, 201, { cart, sessionId }, 'Item added to cart successfully');
});

// @desc    Update cart item quantity
// @route   PUT /api/cart/:productId
// @access  Public
const updateCartItem = asyncHandler(async (req, res) => {
  console.log('📥 [PUT /api/cart/:productId] Request received');
  console.log('🔵 [PUT] Product ID from params:', req.params.productId);
  console.log('📦 [PUT] Request body:', req.body);
  
  const sessionId = getSessionId(req);
  const { productId } = req.params;
  const { quantity } = req.body;
  
  console.log('🔵 [PUT] Session ID:', sessionId);
  console.log('🔵 [PUT] Updating product:', productId, 'to quantity:', quantity);
  
  if (quantity === undefined) {
    console.error('❌ [PUT] Quantity is missing');
    throw new AppError('Quantity is required', 400);
  }
  
  const cart = await cartService.updateQuantity(
    sessionId,
    productId,
    parseInt(quantity)
  );
  
  console.log('✅ [PUT] Cart updated:', cart);
  
  res.setHeader('X-Session-Id', sessionId);
  sendSuccess(res, 200, { cart, sessionId }, 'Cart updated successfully');
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/:productId
// @access  Public
const removeFromCart = asyncHandler(async (req, res) => {
  console.log('📥 [DELETE /api/cart/:productId] Request received');
  console.log('🔵 [DELETE] Product ID from params:', req.params.productId);
  
  const sessionId = getSessionId(req);
  const { productId } = req.params;
  
  console.log('🔵 [DELETE] Session ID:', sessionId);
  console.log('🔵 [DELETE] Removing product:', productId);
  
  const cart = await cartService.removeFromCart(sessionId, productId);
  
  console.log('✅ [DELETE] Item removed, cart updated:', cart);
  
  res.setHeader('X-Session-Id', sessionId);
  sendSuccess(res, 200, { cart, sessionId }, 'Item removed from cart successfully');
});

// @desc    Clear entire cart
// @route   DELETE /api/cart/clear
// @access  Public
const clearCart = asyncHandler(async (req, res) => {
  console.log('📥 [DELETE /api/cart/clear] Request received');
  
  const sessionId = getSessionId(req);
  console.log('🔵 [DELETE /clear] Session ID:', sessionId);
  
  const cart = await cartService.clearCart(sessionId);
  
  console.log('✅ [DELETE /clear] Cart cleared:', cart);
  
  res.setHeader('X-Session-Id', sessionId);
  sendSuccess(res, 200, { cart, sessionId }, 'Cart cleared successfully');
});

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
};