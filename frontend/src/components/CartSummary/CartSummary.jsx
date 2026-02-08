import React from 'react';
import { formatPrice, calculateCartCount } from '../../utils/helpers';
import './CartSummary.css';

const CartSummary = ({ items, totalAmount }) => {
  const itemCount = calculateCartCount(items);

  const handleCheckout = () => {
    alert('💝 Checkout functionality coming soon! Thank you for shopping with Naksh Jewels this Valentine\'s!');
  };

  return (
    <div className="cart-summary">
      <h2 className="cart-summary-title">
        <span className="heart-icon">♥</span>
        Order Summary
      </h2>

      <div className="cart-summary-details">
        <div className="summary-row">
          <span className="summary-label">Items ({itemCount}):</span>
          <span className="summary-value">{formatPrice(totalAmount)}</span>
        </div>

        <div className="summary-row">
          <span className="summary-label">Shipping:</span>
          <span className="summary-value free">FREE</span>
        </div>

        <div className="summary-divider"></div>

        <div className="summary-row total">
          <span className="summary-label">Total:</span>
          <span className="summary-value">{formatPrice(totalAmount)}</span>
        </div>
      </div>

      <button
        onClick={handleCheckout}
        className="btn btn-primary btn-large"
        style={{ width: '100%' }}
      >
        💝 Proceed to Checkout
      </button>

      <div className="valentine-message">
        <p>🎁 Free Valentine's gift wrapping on all orders!</p>
      </div>
    </div>
  );
};

export default CartSummary;