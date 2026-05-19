import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    fetch('/api/products')
      .then(r => r.json())
      .then(d => setFeatured(d.products?.slice(0, 4) || []))
      .catch(() => {});
  }, []);

  return (
    <main>
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: 'url(/images/hero-banner.png)' }} />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-subtitle fade-in">Casio · Seiko</p>
          <h1 className="hero-title fade-in-delay">Time, Elevated</h1>
          <p className="hero-desc fade-in-delay2">
            Discover curated entry-level timepieces from Japan's finest watchmakers.
            Where precision engineering meets everyday elegance.
          </p>
          <Link to="/shop" className="btn btn-gold fade-in-delay2">Explore Collection</Link>
        </div>
      </section>

      <section className="section">
        <p className="section-label">Our Brands</p>
        <h2 className="section-title">Japanese Excellence</h2>
        <div className="divider" />
        <div className="brands-grid">
          <Link to="/shop?brand=casio" className="brand-card fade-in">
            <h3>Casio</h3>
            <p>Innovation through technology. From the iconic F91W to the indestructible G-Shock — affordable precision that defines generations.</p>
            <span className="btn btn-outline btn-sm">Shop Casio →</span>
          </Link>
          <Link to="/shop?brand=seiko" className="brand-card fade-in-delay">
            <h3>Seiko</h3>
            <p>The art of Japanese watchmaking. Automatic movements, cocktail-inspired dials, and heritage — accessible luxury at its finest.</p>
            <span className="btn btn-outline btn-sm">Shop Seiko →</span>
          </Link>
        </div>
      </section>

      {featured.length > 0 && (
        <section className="section">
          <p className="section-label">Curated Selection</p>
          <h2 className="section-title">Featured Timepieces</h2>
          <div className="divider" />
          <div className="products-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/shop" className="btn btn-outline">View All Watches</Link>
          </div>
        </section>
      )}

      <section className="section" style={{ textAlign: 'center' }}>
        <p className="section-label">Why Chronos</p>
        <h2 className="section-title">The Chronos Promise</h2>
        <div className="divider" />
        <div className="values-grid">
          <div className="value-card fade-in">
            <div className="icon">🔒</div>
            <h3>Authentic</h3>
            <p>Every watch is 100% genuine with manufacturer warranty</p>
          </div>
          <div className="value-card fade-in-delay">
            <div className="icon">📦</div>
            <h3>Free Shipping</h3>
            <p>Complimentary shipping on all orders over $50</p>
          </div>
          <div className="value-card fade-in-delay2">
            <div className="icon">↩️</div>
            <h3>Easy Returns</h3>
            <p>30-day hassle-free return policy</p>
          </div>
        </div>
      </section>
    </main>
  );
}
