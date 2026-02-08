import api from './api';

const cartService = {
  /**
   * Get cart
   * @returns {Promise<Object>} Cart object
   */
  getCart: async () => {
    try {
      console.log('🔵 [Cart Service] Fetching cart...');
      const response = await api.get('/cart');
      console.log('✅ [Cart Service] Cart fetched successfully:', response.data);
      return response.data.data.cart;
    } catch (error) {
      console.error('❌ [Cart Service] Get cart error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        config: error.config
      });
      throw error;
    }
  },

  /**
   * Add item to cart
   * @param {Object} item - Item to add {productId, quantity, name, price, image}
   * @returns {Promise<Object>} Updated cart
   */
  addToCart: async (item) => {
    try {
      console.log('🔵 [Cart Service] Adding to cart:', item);
      const response = await api.post('/cart', item);
      console.log('✅ [Cart Service] Item added successfully:', response.data);
      return response.data.data.cart;
    } catch (error) {
      console.error('❌ [Cart Service] Add to cart error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status,
        requestData: item
      });
      throw error;
    }
  },

  /**
   * Update cart item quantity
   * @param {string} productId - Product ID
   * @param {number} quantity - New quantity
   * @returns {Promise<Object>} Updated cart
   */
  updateCartItem: async (productId, quantity) => {
    try {
      console.log(`🔵 [Cart Service] Updating cart item ${productId} to quantity ${quantity}`);
      const url = `/cart/${productId}`;
      console.log('🔵 [Cart Service] Request URL:', url);
      
      const response = await api.put(url, { quantity });
      console.log('✅ [Cart Service] Cart updated successfully:', response.data);
      return response.data.data.cart;
    } catch (error) {
      console.error('❌ [Cart Service] Update cart error:', {
        message: error.message,
        productId,
        quantity,
        url: `/cart/${productId}`,
        response: error.response?.data,
        status: error.response?.status,
        fullError: error
      });
      throw error;
    }
  },

  /**
   * Remove item from cart
   * @param {string} productId - Product ID
   * @returns {Promise<Object>} Updated cart
   */
  removeFromCart: async (productId) => {
    try {
      console.log(`🔵 [Cart Service] Removing item ${productId} from cart`);
      const url = `/cart/${productId}`;
      console.log('🔵 [Cart Service] Request URL:', url);
      
      const response = await api.delete(url);
      console.log('✅ [Cart Service] Item removed successfully:', response.data);
      return response.data.data.cart;
    } catch (error) {
      console.error('❌ [Cart Service] Remove from cart error:', {
        message: error.message,
        productId,
        url: `/cart/${productId}`,
        response: error.response?.data,
        status: error.response?.status,
        fullError: error
      });
      throw error;
    }
  },

  /**
   * Clear entire cart
   * @returns {Promise<Object>} Empty cart
   */
  clearCart: async () => {
    try {
      console.log('🔵 [Cart Service] Clearing cart...');
      const response = await api.delete('/cart/clear');
      console.log('✅ [Cart Service] Cart cleared successfully:', response.data);
      return response.data.data.cart;
    } catch (error) {
      console.error('❌ [Cart Service] Clear cart error:', {
        message: error.message,
        response: error.response?.data,
        status: error.response?.status
      });
      throw error;
    }
  }
};

export default cartService;