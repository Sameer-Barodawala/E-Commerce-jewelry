import React, { useContext } from 'react';
import { AppContext } from '../../App';
import ProductCard from '../ProductCard/ProductCard';
import './ProductList.css';

const ProductList = () => {
  const { state } = useContext(AppContext);
  const { products, loading, error } = state;

  // Loading State
  if (loading) {
    return (
      <div className="product-list-status">
        <div className="spinner"></div>
        <p>Loading beautiful jewelry...</p>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="product-list-status error">
        <span className="error-icon">⚠️</span>
        <h3>Oops! Something went wrong</h3>
        <p>{error}</p>
      </div>
    );
  }

  // Empty State
  if (!products || products.length === 0) {
    return (
      <div className="product-list-status empty">
        <span className="empty-icon">💍</span>
        <h3>No products found</h3>
        <p>Check back soon for new arrivals!</p>
      </div>
    );
  }

  // Product Grid
  return (
    <div className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;