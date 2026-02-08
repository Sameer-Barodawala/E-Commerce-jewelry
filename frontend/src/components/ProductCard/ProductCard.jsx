import React, { useState, useContext } from 'react';
import { AppContext } from '../../App';
import { formatPrice } from '../../utils/helpers';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useContext(AppContext);
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddToCart = async () => {
    setIsAdding(true);
    
    const cartItem = {
      productId: product.id,
      quantity: 1,
      name: product.name,
      price: product.price,
      image: product.image
    };

    const result = await addToCart(cartItem);
    
    setIsAdding(false);
    
    if (result.success) {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 2000);
    }
  };

  return (
    <div className="product-card">
      {/* Product Image */}
      <div className="product-image-wrapper">
        <img 
          src={product.image} 
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        {product.stock < 5 && product.stock > 0 && (
          <span className="stock-badge">Only {product.stock} left</span>
        )}
        {product.stock === 0 && (
          <span className="stock-badge out-of-stock">Out of Stock</span>
        )}
      </div>

      {/* Product Details */}
      <div className="product-details">
        <h3 className="product-name">{product.name}</h3>
        
        <p className="product-description">
          {product.description}
        </p>

        <div className="product-meta">
          <span className="product-material">{product.material}</span>
          <span className="product-weight">{product.weight}</span>
        </div>

        <div className="product-footer">
          <div className="product-price">
            <span className="price-label">Price:</span>
            <span className="price-value">{formatPrice(product.price)}</span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={isAdding || product.stock === 0}
            className="btn btn-primary btn-medium"
          >
            {isAdding ? 'Adding...' : showSuccess ? '✓ Added!' : '♥ Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;