import React from 'react';
import { Link } from 'react-router-dom';
import './EmptyCart.css';

const EmptyCart = () => {
  return (
    <div className="empty-cart">
      <div className="empty-cart-content">
        <span className="empty-cart-icon">💝</span>
        <h2 className="empty-cart-title">Your cart is empty</h2>
        <p className="empty-cart-message">
          Add some sparkle to your Valentine's celebration!
          <br />
          Explore our beautiful jewelry collection.
        </p>
        <Link to="/products" className="btn btn-primary btn-large">
          ♥ Browse Products
        </Link>
      </div>
    </div>
  );
};

export default EmptyCart;