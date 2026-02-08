import React, { createContext, useReducer, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage/HomePage';
import ProductListingPage from './pages/ProductListingPage/ProductListingPage';
import CartPage from './pages/CartPage/CartPage';
import EventsPage from './pages/EventsPage/EventsPage';
import productService from './services/productService';
import cartService from './services/cartService';
import './App.css';

// Create Context for global state
export const AppContext = createContext();

// Initial state
const initialState = {
  products: [],
  cart: { items: [], totalAmount: 0 },
  loading: false,
  error: null
};

// Reducer function
function appReducer(state, action) {
  console.log('🔄 [App Reducer] Action:', action.type, action.payload);
  
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload, loading: false };
    case 'SET_CART':
      console.log('📦 [App Reducer] Setting cart:', action.payload);
      return { ...state, cart: action.payload, loading: false };
    case 'SET_ERROR':
      console.error('❌ [App Reducer] Error:', action.payload);
      return { ...state, error: action.payload, loading: false };
    default:
      return state;
  }
}

function App() {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // ✅ Wrap all action functions in useCallback to prevent recreating them on every render
  const fetchProducts = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      console.log('🔵 [App] Fetching products...');
      const products = await productService.getAllProducts();
      console.log('✅ [App] Products loaded:', products.length);
      dispatch({ type: 'SET_PRODUCTS', payload: products });
    } catch (error) {
      console.error('❌ [App] Failed to load products:', error);
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load products' });
    }
  }, []); // No dependencies

  const addToCart = useCallback(async (item) => {
    try {
      console.log('🔵 [App] Adding to cart:', item);
      const cart = await cartService.addToCart(item);
      console.log('✅ [App] Cart updated after add:', cart);
      dispatch({ type: 'SET_CART', payload: cart });
      return { success: true };
    } catch (error) {
      console.error('❌ [App] Add to cart failed:', error);
      return { success: false, error };
    }
  }, []); // No dependencies

  const updateCart = useCallback(async (productId, quantity) => {
    try {
      console.log(`🔵 [App] Updating cart - Product: ${productId}, Quantity: ${quantity}`);
      const cart = await cartService.updateCartItem(productId, quantity);
      console.log('✅ [App] Cart updated:', cart);
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (error) {
      console.error('❌ [App] Failed to update cart:', error);
      alert(`Failed to update cart: ${error.message || 'Unknown error'}`);
    }
  }, []); // No dependencies

  const removeFromCart = useCallback(async (productId) => {
    try {
      console.log(`🔵 [App] Removing from cart - Product: ${productId}`);
      const cart = await cartService.removeFromCart(productId);
      console.log('✅ [App] Item removed, cart updated:', cart);
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (error) {
      console.error('❌ [App] Failed to remove item:', error);
      alert(`Failed to remove item: ${error.message || 'Unknown error'}`);
    }
  }, []); // No dependencies

  const fetchCart = useCallback(async () => {
    try {
      console.log('🔵 [App] Fetching cart...');
      const cart = await cartService.getCart();
      console.log('✅ [App] Cart fetched:', cart);
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (error) {
      console.error('❌ [App] Failed to fetch cart:', error);
      alert(`Failed to load cart: ${error.message || 'Unknown error'}`);
    }
  }, []); // No dependencies

  // Fetch initial cart on mount
  useEffect(() => {
    const loadInitialCart = async () => {
      try {
        console.log('🔵 [App] Fetching initial cart...');
        const cart = await cartService.getCart();
        console.log('✅ [App] Initial cart loaded:', cart);
        dispatch({ type: 'SET_CART', payload: cart });
      } catch (error) {
        console.error('❌ [App] Failed to fetch initial cart:', error);
        // Initialize empty cart on error
        dispatch({ type: 'SET_CART', payload: { items: [], totalAmount: 0 } });
      }
    };
    loadInitialCart();
  }, []); // Run only once on mount

  // Context value - wrapped in useMemo to prevent recreation
  const contextValue = {
    state,
    dispatch,
    fetchProducts,
    addToCart,
    updateCart,
    removeFromCart,
    fetchCart
  };

  return (
    <AppContext.Provider value={contextValue}>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductListingPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/events" element={<EventsPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AppContext.Provider>
  );
}

export default App;