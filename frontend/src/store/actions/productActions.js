
import productService from '../../services/productService';
import {
  FETCH_PRODUCTS_REQUEST,
  FETCH_PRODUCTS_SUCCESS,
  FETCH_PRODUCTS_FAILURE,
  FETCH_PRODUCT_REQUEST,
  FETCH_PRODUCT_SUCCESS,
  FETCH_PRODUCT_FAILURE
} from '../types/actionTypes';

/**
 * Fetch all products
 */
export const fetchProducts = () => async (dispatch) => {
  dispatch({ type: FETCH_PRODUCTS_REQUEST });
  
  try {
    const products = await productService.getAllProducts();
    dispatch({
      type: FETCH_PRODUCTS_SUCCESS,
      payload: products
    });
  } catch (error) {
    dispatch({
      type: FETCH_PRODUCTS_FAILURE,
      payload: error.message || 'Failed to fetch products'
    });
  }
};

/**
 * Fetch single product by ID
 */
export const fetchProductById = (productId) => async (dispatch) => {
  dispatch({ type: FETCH_PRODUCT_REQUEST });
  
  try {
    const product = await productService.getProductById(productId);
    dispatch({
      type: FETCH_PRODUCT_SUCCESS,
      payload: product
    });
  } catch (error) {
    dispatch({
      type: FETCH_PRODUCT_FAILURE,
      payload: error.message || 'Failed to fetch product'
    });
  }
};