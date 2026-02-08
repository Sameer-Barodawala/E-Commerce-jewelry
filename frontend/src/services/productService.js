

import api from './api';

const productService = {
  /**
   * Get all products
   * @returns {Promise<Array>} Array of products
   */
  getAllProducts: async () => {
    try {
      console.log('🔵 [Product Service] Fetching all products...');
      const response = await api.get('/products');
      console.log('✅ [Product Service] Full response:', response);
      console.log('✅ [Product Service] response.data:', response.data);
      
      // Handle multiple possible response structures:
      let products;
      
      // Option 1: { data: { products: [...] } }
      if (response.data?.data?.products) {
        products = response.data.data.products;
        console.log('📦 [Product Service] Found products at: response.data.data.products');
      }
      // Option 2: { data: [...] } (array directly in data)
      else if (Array.isArray(response.data?.data)) {
        products = response.data.data;
        console.log('📦 [Product Service] Found products at: response.data.data');
      }
      // Option 3: { products: [...] } (products at root of data)
      else if (response.data?.products) {
        products = response.data.products;
        console.log('📦 [Product Service] Found products at: response.data.products');
      }
      // Option 4: [...] (array directly in response.data)
      else if (Array.isArray(response.data)) {
        products = response.data;
        console.log('📦 [Product Service] Found products at: response.data');
      }
      // Fallback
      else {
        console.error('❌ [Product Service] Unknown response structure!');
        console.error('Response:', response.data);
        products = [];
      }
      
      console.log('📊 [Product Service] Product count:', products?.length);
      
      if (products && products.length > 0) {
        console.log('🔍 [Product Service] First product:', products[0]);
        console.log('🔍 [Product Service] First product ID:', products[0]?.id);
        console.log('🔍 [Product Service] First product keys:', Object.keys(products[0]));
      }
      
      return products;
    } catch (error) {
      console.error('❌ [Product Service] Error fetching products:', error);
      throw error;
    }
  },

  /**
   * Get product by ID
   * @param {string} productId - Product ID
   * @returns {Promise<Object>} Product object
   */
  getProductById: async (productId) => {
    try {
      console.log(`🔵 [Product Service] Fetching product: ${productId}`);
      const response = await api.get(`/products/${productId}`);
      console.log('✅ [Product Service] Product response:', response.data);
      
      // Handle multiple possible response structures:
      let product;
      
      if (response.data?.data?.product) {
        product = response.data.data.product;
      } else if (response.data?.data) {
        product = response.data.data;
      } else if (response.data?.product) {
        product = response.data.product;
      } else {
        product = response.data;
      }
      
      console.log('📦 [Product Service] Extracted product:', product);
      
      return product;
    } catch (error) {
      console.error(`❌ [Product Service] Error fetching product ${productId}:`, error);
      throw error;
    }
  }
};

export default productService;