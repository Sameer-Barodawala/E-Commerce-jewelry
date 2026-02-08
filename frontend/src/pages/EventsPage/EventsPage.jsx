import React, { useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../../App';
import ProductCard from '../../components/ProductCard/ProductCard';
import './EventsPage.css';

const EventsPage = () => {
  const { state, fetchProducts } = useContext(AppContext);

  useEffect(() => {
    if (state.products.length === 0) {
      fetchProducts();
    }
  }, []);

  // Get first 4 products for featured section
  const featuredProducts = state.products.slice(0, 4);

  return (
    <div className="events-page">
      {/* Valentine's Hero Section */}
      <section className="event-hero-section">
        <div className="container">
          <div className="event-hero-content">
            <div className="event-hero-text">
              <h1 className="event-hero-title">
                <span className="event-title-accent">This Valentine's,</span>
                <br />
                Express Your Love
                <br />
                <span className="event-title-highlight">With Timeless Elegance</span>
              </h1>
              <p className="event-hero-description">
                Discover our exclusive Valentine's collection of handcrafted jewelry, 
                designed to make your special moments unforgettable.
              </p>
              <div className="event-hero-buttons">
                <Link to="/products" className="btn btn-primary btn-large">
                  ♥ Shop Valentine's Collection
                </Link>
              </div>
            </div>
            <div className="event-hero-decoration">
              <div className="floating-hearts">
                <span className="heart heart-1">♥</span>
                <span className="heart heart-2">♥</span>
                <span className="heart heart-3">♥</span>
                <span className="heart heart-4">♥</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers */}
      <section className="event-offers-section">
        <div className="container">
          <h2 className="event-section-title">💝 Valentine's Special Offers</h2>
          <div className="event-offers-grid">
            <div className="event-offer-card">
              <span className="offer-icon">🎁</span>
              <h3>Free Gift Wrapping</h3>
              <p>Beautiful Valentine's packaging on all orders</p>
            </div>
            <div className="event-offer-card">
              <span className="offer-icon">🚚</span>
              <h3>Free Shipping</h3>
              <p>Complimentary delivery for Valentine's gifts</p>
            </div>
            <div className="event-offer-card">
              <span className="offer-icon">💌</span>
              <h3>Personalized Card</h3>
              <p>Include a custom message with your gift</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Valentine's Products */}
      {!state.loading && featuredProducts.length > 0 && (
        <section className="event-featured-section">
          <div className="container">
            <h2 className="event-section-title">
              <span className="event-title-decoration">♥</span>
              Featured Valentine's Collection
              <span className="event-title-decoration">♥</span>
            </h2>
            <div className="event-featured-grid">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <div className="event-featured-cta">
              <Link to="/products" className="btn btn-secondary btn-large">
                View All Products
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Valentine's Banner */}
      <section className="event-banner">
        <div className="container">
          <div className="event-banner-content">
            <h2>💝 Limited Time Valentine's Offer</h2>
            <p>Express delivery available • Gift wrapping included • Personalized messaging</p>
            <Link to="/products" className="btn btn-primary btn-large">
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      {/* Event Note */}
      <section className="event-note-section">
        <div className="container">
          <div className="event-note">
            <p className="event-note-text">
              💡 <strong>Note:</strong> This page showcases our current seasonal event. 
              Check back for special collections during Diwali, Christmas, and other celebrations!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EventsPage;