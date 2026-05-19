import React from 'react';

export default function About() {
  return (
    <div className="info-page">
      <p className="section-label" style={{ textAlign: 'left' }}>Our Story</p>
      <h1>About Chronos</h1>
      <div className="gold-line" />
      <p>
        Chronos was born from a simple belief: exceptional watchmaking shouldn't require an exceptional budget.
        We curate the finest entry-level timepieces from Japan's two most iconic watchmakers — Casio and Seiko —
        bringing decades of horological excellence to your wrist at prices that make sense.
      </p>
      <p>
        Whether it's the unyielding resilience of a G-Shock, the nostalgic charm of a Casio digital, the mesmerizing
        sweep of a Seiko automatic, or the cocktail-inspired elegance of a Presage dial — every watch in our
        collection has been hand-selected for its craftsmanship, design, and value.
      </p>

      <div className="values-grid">
        <div className="value-card">
          <div className="icon">🇯🇵</div>
          <h3>Japanese Heritage</h3>
          <p>Both Casio and Seiko represent the pinnacle of Japanese precision manufacturing</p>
        </div>
        <div className="value-card">
          <div className="icon">✨</div>
          <h3>Curated Selection</h3>
          <p>Every timepiece is hand-picked by watch enthusiasts for quality and design</p>
        </div>
        <div className="value-card">
          <div className="icon">🛡️</div>
          <h3>100% Authentic</h3>
          <p>Genuine products with full manufacturer warranty and support</p>
        </div>
        <div className="value-card">
          <div className="icon">💎</div>
          <h3>Accessible Luxury</h3>
          <p>Premium timepieces at entry-level prices — no compromises</p>
        </div>
      </div>

      <p>
        Our mission is simple: to be the most trusted destination for entry-level watches from Casio and Seiko.
        Every purchase comes with authenticity guaranteed, free shipping on orders over $50, and our 30-day
        hassle-free return policy.
      </p>
    </div>
  );
}
