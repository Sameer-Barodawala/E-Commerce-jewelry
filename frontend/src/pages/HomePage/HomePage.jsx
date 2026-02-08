import React, { useEffect, useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppContext } from '../../App';
import ProductCard from '../../components/ProductCard/ProductCard';
import './HomePage.css';

const HomePage = () => {
  const { state, fetchProducts } = useContext(AppContext);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    if (state.products.length === 0) {
      fetchProducts();
    }
  }, []);

  // Get featured products for slider
  const featuredProducts = state.products.slice(0, 6);
  const productsPerSlide = 3;
  const totalSlides = Math.ceil(featuredProducts.length / productsPerSlide);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);
    return () => clearInterval(timer);
  }, [totalSlides]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const getCurrentProducts = () => {
    const start = currentSlide * productsPerSlide;
    return featuredProducts.slice(start, start + productsPerSlide);
  };

  return (
    <div className="home-page">
      {/* Hero Section - New Arrivals */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <div className="hero-text">
              <span className="hero-badge">New Arrivals</span>
              <h1 className="hero-title">
                Discover Timeless
                <br />
                <span className="hero-highlight">Elegance</span>
              </h1>
              <p className="hero-description">
                Explore our latest collection of exquisite handcrafted jewelry, 
                designed to complement your unique style and celebrate life's precious moments.
              </p>
              <div className="hero-buttons">
                <Link to="/products" className="btn btn-primary btn-large">
                  Shop New Arrivals
                </Link>
                <Link to="/events" className="btn btn-outline btn-large">
                  Special Offers
                </Link>
              </div>
            </div>
            <div className="hero-image">
              <div className="jewelry-showcase">
                <div className="showcase-circle"></div>
                <div className="showcase-accent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Naksh Jewels</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">💎</div>
              <h3>Premium Quality</h3>
              <p>Each piece is crafted with precision using the finest materials</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎁</div>
              <h3>Complimentary Gift Wrapping</h3>
              <p>Elegant packaging for every purchase at no extra cost</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✨</div>
              <h3>Lifetime Warranty</h3>
              <p>Your investment is protected with our comprehensive warranty</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3>Free Shipping</h3>
              <p>Complimentary delivery on all orders nationwide</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Slider */}
      {!state.loading && featuredProducts.length > 0 && (
        <section className="featured-section">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Featured Collection</h2>
              <div className="slider-controls">
                <button onClick={prevSlide} className="slider-btn" aria-label="Previous">
                  ←
                </button>
                <div className="slider-dots">
                  {Array.from({ length: totalSlides }).map((_, index) => (
                    <button
                      key={`dot-${index}`}
                      onClick={() => setCurrentSlide(index)}
                      className={`slider-dot ${currentSlide === index ? 'active' : ''}`}
                      aria-label={`Go to slide ${index + 1}`}
                    />
                  ))}
                </div>
                <button onClick={nextSlide} className="slider-btn" aria-label="Next">
                  →
                </button>
              </div>
            </div>
            
            <div className="products-slider">
              <div 
                className="slider-track"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {featuredProducts.map((product) => (
                  <div key={product.id} className="slider-item">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            </div>

            <div className="featured-cta">
              <Link to="/products" className="btn btn-secondary btn-large">
                View All Products
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Categories Preview */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="categories-grid">
            <Link to="/products" className="category-card">
              <div className="category-icon">💍</div>
              <h3>Rings</h3>
            </Link>
            <Link to="/products" className="category-card">
              <div className="category-icon">📿</div>
              <h3>Necklaces</h3>
            </Link>
            <Link to="/products" className="category-card">
              <div className="category-icon">👂</div>
              <h3>Earrings</h3>
            </Link>
            <Link to="/products" className="category-card">
              <div className="category-icon">⌚</div>
              <h3>Bracelets</h3>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;