import React, { useEffect, useContext } from 'react';
import { AppContext } from '../../App';
import ProductList from '../../components/ProductList/ProductList';
import './ProductListingPage.css';

const ProductListingPage = () => {
  const { state, fetchProducts } = useContext(AppContext);

  useEffect(() => {
    if (state.products.length === 0) {
      fetchProducts();
    }
  }, []);

  return (
    <div className="product-listing-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <h1 className="page-title">
            
            Jewelry Collection
          </h1>
          <p className="page-subtitle">
            Discover timeless pieces that speak the language of love
          </p>
        </div>

        {/* Product Count */}
        {!state.loading && !state.error && state.products.length > 0 && (
          <div className="product-count">
            <p>Showing {state.products.length} beautiful pieces</p>
          </div>
        )}

        {/* Product List */}
        <ProductList />
      </div>
    </div>
  );
};

export default ProductListingPage;