import React, { useContext } from 'react';
import { AppContext } from '../../App';
import { formatPrice } from '../../utils/helpers';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateCart, removeFromCart } = useContext(AppContext);

  const handleIncrement = () => {
    updateCart(item.productId, item.quantity + 1);
  };

  const handleDecrement = () => {
    if (item.quantity > 1) {
      updateCart(item.productId, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    removeFromCart(item.productId);
  };

  const itemTotal = item.price * item.quantity;

  return (
    <div className="cart-item">
      {/* Product Image */}
      <div className="cart-item-image">
        <img src={item.image} alt={item.name} />
      </div>

      {/* Product Details */}
      <div className="cart-item-details">
        <h3 className="cart-item-name">{item.name}</h3>
        <p className="cart-item-price">{formatPrice(item.price)} each</p>
      </div>

      {/* Quantity Controls */}
      <div className="cart-item-quantity">
        <button
          className="quantity-btn"
          onClick={handleDecrement}
          disabled={item.quantity <= 1}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="quantity-value">{item.quantity}</span>
        <button
          className="quantity-btn"
          onClick={handleIncrement}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

      {/* Item Total */}
      <div className="cart-item-total">
        <span className="total-label">Total:</span>
        <span className="total-value">{formatPrice(itemTotal)}</span>
      </div>

      {/* Remove Button */}
      <button
        className="cart-item-remove"
        onClick={handleRemove}
        aria-label="Remove item"
      >
        <span className="remove-icon">🗑️</span>
      </button>
    </div>
  );
};

export default CartItem;