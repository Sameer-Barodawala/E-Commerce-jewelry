import React, { useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../../App';
import CartItem from '../../components/CartItem/CartItem';
import CartSummary from '../../components/CartSummary/CartSummary';
import './CartPage.css';

const CartPage = () => {
  const { state, fetchCart } = useContext(AppContext);
  const { cart, loading } = state;

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  // Loading State
  if (loading) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-loading">
            <div className="spinner"></div>
            <p>Loading your cart...</p>
          </div>
        </div>
      </div>
    );
  }

  const hasItems = cart?.items && cart.items.length > 0;

  return (
    <div className="cart-page">
      <div className="container">
        {/* Page Header */}
        <div className="cart-header">
          <h1 className="cart-title">
            <span className="cart-icon">🛒</span>
            Your Shopping Cart
          </h1>
          <Link to="/products" className="btn btn-outline btn-medium">
            ← Continue Shopping
          </Link>
        </div>

        {/* Empty Cart Message */}
        {!hasItems ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some items to get started!</p>
            <Link to="/products" className="btn btn-primary btn-large">
              Browse Products
            </Link>
          </div>
        ) : (
          /* Cart with Items */
          <div className="cart-content">
            {/* Cart Items */}
            <div className="cart-items-section">
              <div className="cart-items-header">
                <h2>Cart Items ({cart.items.length})</h2>
              </div>
              <div className="cart-items-list">
                {cart.items.map((item, index) => (
                  <CartItem key={`${item.productId}-${index}`} item={item} />
                ))}
              </div>
            </div>

            {/* Cart Summary */}
            <div className="cart-summary-section">
              <CartSummary items={cart.items} totalAmount={cart.totalAmount} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;