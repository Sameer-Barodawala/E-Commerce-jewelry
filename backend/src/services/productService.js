
const Product = require('../models/Product');
const config = require('../config/env');
const { inMemoryDB } = require('../config/database');
const productsData = require('../data/products.json');
const AppError = require('../utils/AppError');

class ProductService {
  async getAllProducts() {
    if (config.useInMemory) {
      // Initialize in-memory data if empty
      if (inMemoryDB.products.length === 0) {
        inMemoryDB.products = [...productsData];
      }
      return inMemoryDB.products;
    }

    // Fetch from MongoDB
    const products = await Product.find();
    
    // If no products in DB, seed with initial data
    if (products.length === 0) {
      await Product.insertMany(productsData);
      return productsData;
    }
    
    return products;
  }

  async getProductById(productId) {
    if (config.useInMemory) {
      const product = inMemoryDB.products.find(p => p.id === productId);
      if (!product) {
        throw new AppError('Product not found', 404);
      }
      return product;
    }

    // Fetch from MongoDB
    const product = await Product.findOne({ _id: productId });
    if (!product) {
      throw new AppError('Product not found', 404);
    }
    
    return product;
  }

  async checkStock(productId, quantity) {
    const product = await this.getProductById(productId);
    
    if (product.stock < quantity) {
      throw new AppError(
        `Insufficient stock. Only ${product.stock} items available`,
        400
      );
    }
    
    return true;
  }
}

module.exports = new ProductService();