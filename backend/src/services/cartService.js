const Cart = require('../models/Cart');
const config = require('../config/env');
const { inMemoryDB } = require('../config/database');
const productService = require('./productService');
const AppError = require('../utils/AppError');

class CartService {
  // Generate a simple session ID for in-memory carts
  generateSessionId() {
    const sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    console.log('🆕 [Cart Service] Generated session ID:', sessionId);
    return sessionId;
  }

  async getCart(sessionId) {
    console.log('🔍 [Cart Service] Getting cart for session:', sessionId);
    console.log('🔍 [Cart Service] Using in-memory DB:', config.useInMemory);
    
    if (config.useInMemory) {
      let cart = inMemoryDB.carts.find(c => c.sessionId === sessionId);
      
      if (!cart) {
        console.log('📦 [Cart Service] Creating new in-memory cart');
        cart = {
          sessionId,
          items: [],
          totalAmount: 0
        };
        inMemoryDB.carts.push(cart);
      } else {
        console.log('✅ [Cart Service] Found existing cart:', cart);
      }
      
      return cart;
    }

    // MongoDB
    console.log('🔍 [Cart Service] Querying MongoDB for cart');
    let cart = await Cart.findOne({ sessionId });
    
    if (!cart) {
      console.log('📦 [Cart Service] Creating new MongoDB cart');
      cart = await Cart.create({
        sessionId,
        items: [],
        totalAmount: 0
      });
    } else {
      console.log('✅ [Cart Service] Found existing MongoDB cart:', cart);
    }
    
    return cart;
  }

  async addToCart(sessionId, productId, quantity, productData) {
    console.log('➕ [Cart Service] Adding to cart:', { sessionId, productId, quantity, productData });
    
    // Validate stock availability
    try {
      await productService.checkStock(productId, quantity);
      console.log('✅ [Cart Service] Stock validated');
    } catch (error) {
      console.error('❌ [Cart Service] Stock validation failed:', error);
      throw error;
    }
    
    const cart = await this.getCart(sessionId);
    console.log('📦 [Cart Service] Current cart:', cart);
    
    // Check if product already exists in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.productId === productId
    );
    
    if (existingItemIndex > -1) {
      console.log('🔄 [Cart Service] Updating existing item at index:', existingItemIndex);
      // Update quantity of existing item
      const newQuantity = cart.items[existingItemIndex].quantity + quantity;
      
      // Validate new quantity against stock
      await productService.checkStock(productId, newQuantity);
      
      cart.items[existingItemIndex].quantity = newQuantity;
      console.log('✅ [Cart Service] Updated quantity to:', newQuantity);
    } else {
      console.log('🆕 [Cart Service] Adding new item to cart');
      // Add new item to cart
      // If productData not provided, fetch from product service
      let itemData = productData;
      if (!itemData || !itemData.name || !itemData.price || !itemData.image) {
        console.log('🔍 [Cart Service] Fetching product details from service');
        const product = await productService.getProductById(productId);
        itemData = {
          name: product.name,
          price: product.price,
          image: product.image
        };
      }
      
      cart.items.push({
        productId,
        name: itemData.name,
        price: itemData.price,
        quantity,
        image: itemData.image
      });
      console.log('✅ [Cart Service] New item added');
    }
    
    // Calculate total
    cart.totalAmount = cart.items.reduce(
      (total, item) => total + (item.price * item.quantity),
      0
    );
    console.log('💰 [Cart Service] Total amount calculated:', cart.totalAmount);
    
    if (config.useInMemory) {
      console.log('✅ [Cart Service] Returning in-memory cart');
      return cart;
    }
    
    // Save to MongoDB
    console.log('💾 [Cart Service] Saving to MongoDB');
    await cart.save();
    console.log('✅ [Cart Service] Cart saved to MongoDB');
    return cart;
  }

  async updateQuantity(sessionId, productId, quantity) {
    console.log('🔄 [Cart Service] Updating quantity:', { sessionId, productId, quantity });
    
    const cart = await this.getCart(sessionId);
    console.log('📦 [Cart Service] Current cart:', cart);
    
    const itemIndex = cart.items.findIndex(
      item => item.productId === productId
    );
    
    if (itemIndex === -1) {
      console.error('❌ [Cart Service] Product not found in cart:', productId);
      throw new AppError('Product not found in cart', 404);
    }
    
    console.log('✅ [Cart Service] Found item at index:', itemIndex);
    
    if (quantity === 0) {
      console.log('🗑️ [Cart Service] Removing item (quantity = 0)');
      // Remove item from cart
      cart.items.splice(itemIndex, 1);
    } else {
      // Validate stock
      await productService.checkStock(productId, quantity);
      
      // Update quantity
      cart.items[itemIndex].quantity = quantity;
      console.log('✅ [Cart Service] Quantity updated to:', quantity);
    }
    
    // Recalculate total
    cart.totalAmount = cart.items.reduce(
      (total, item) => total + (item.price * item.quantity),
      0
    );
    console.log('💰 [Cart Service] Total amount recalculated:', cart.totalAmount);
    
    if (config.useInMemory) {
      console.log('✅ [Cart Service] Returning updated in-memory cart');
      return cart;
    }
    
    console.log('💾 [Cart Service] Saving updated cart to MongoDB');
    await cart.save();
    console.log('✅ [Cart Service] Cart saved');
    return cart;
  }

  async removeFromCart(sessionId, productId) {
    console.log('🗑️ [Cart Service] Removing from cart:', { sessionId, productId });
    return this.updateQuantity(sessionId, productId, 0);
  }

  async clearCart(sessionId) {
    console.log('🧹 [Cart Service] Clearing cart for session:', sessionId);
    
    const cart = await this.getCart(sessionId);
    cart.items = [];
    cart.totalAmount = 0;
    
    console.log('✅ [Cart Service] Cart cleared');
    
    if (config.useInMemory) {
      return cart;
    }
    
    console.log('💾 [Cart Service] Saving cleared cart to MongoDB');
    await cart.save();
    return cart;
  }
}

module.exports = new CartService();