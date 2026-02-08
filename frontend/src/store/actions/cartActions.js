import cartService from '../../services/cartService';
import {
  FETCH_CART_REQUEST,
  FETCH_CART_SUCCESS,
  FETCH_CART_FAILURE,
  ADD_TO_CART_REQUEST,
  ADD_TO_CART_SUCCESS,
  ADD_TO_CART_FAILURE,
  UPDATE_CART_REQUEST,
  UPDATE_CART_SUCCESS,
  UPDATE_CART_FAILURE,
  REMOVE_FROM_CART_REQUEST,
  REMOVE_FROM_CART_SUCCESS,
  REMOVE_FROM_CART_FAILURE,
  CLEAR_CART_REQUEST,
  CLEAR_CART_SUCCESS,
  CLEAR_CART_FAILURE
} from '../types/actionTypes';

/**
 * Fetch cart
 */
export const fetchCart = () => async (dispatch) => {
  dispatch({ type: FETCH_CART_REQUEST });
  
  try {
    const cart = await cartService.getCart();
    dispatch({
      type: FETCH_CART_SUCCESS,
      payload: cart
    });
  } catch (error) {
    dispatch({
      type: FETCH_CART_FAILURE,
      payload: error.message || 'Failed to fetch cart'
    });
  }
};

/**
 * Add item to cart
 */
export const addToCart = (item) => async (dispatch) => {
  dispatch({ type: ADD_TO_CART_REQUEST });
  
  try {
    const cart = await cartService.addToCart(item);
    dispatch({
      type: ADD_TO_CART_SUCCESS,
      payload: cart
    });
    return { success: true };
  } catch (error) {
    dispatch({
      type: ADD_TO_CART_FAILURE,
      payload: error.message || 'Failed to add item to cart'
    });
    return { success: false, error };
  }
};

/**
 * Update cart item quantity
 */
export const updateCartItem = (productId, quantity) => async (dispatch) => {
  dispatch({ type: UPDATE_CART_REQUEST });
  
  try {
    const cart = await cartService.updateCartItem(productId, quantity);
    dispatch({
      type: UPDATE_CART_SUCCESS,
      payload: cart
    });
  } catch (error) {
    dispatch({
      type: UPDATE_CART_FAILURE,
      payload: error.message || 'Failed to update cart'
    });
  }
};

/**
 * Remove item from cart
 */
export const removeFromCart = (productId) => async (dispatch) => {
  dispatch({ type: REMOVE_FROM_CART_REQUEST });
  
  try {
    const cart = await cartService.removeFromCart(productId);
    dispatch({
      type: REMOVE_FROM_CART_SUCCESS,
      payload: cart
    });
  } catch (error) {
    dispatch({
      type: REMOVE_FROM_CART_FAILURE,
      payload: error.message || 'Failed to remove item'
    });
  }
};

/**
 * Clear entire cart
 */
export const clearCart = () => async (dispatch) => {
  dispatch({ type: CLEAR_CART_REQUEST });
  
  try {
    const cart = await cartService.clearCart();
    dispatch({
      type: CLEAR_CART_SUCCESS,
      payload: cart
    });
  } catch (error) {
    dispatch({
      type: CLEAR_CART_FAILURE,
      payload: error.message || 'Failed to clear cart'
    });
  }
};