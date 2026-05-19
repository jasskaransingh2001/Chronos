import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div>
          <div className="footer-brand">Chronos</div>
          <p>Your destination for premium entry-level timepieces. Curating the finest from Casio and Seiko — where Japanese craftsmanship meets accessible luxury.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <ul>
            <li><Link to="/shop">All Watches</Link></li>
            <li><Link to="/shop?brand=casio">Casio Collection</Link></li>
            <li><Link to="/shop?brand=seiko">Seiko Collection</Link></li>
            <li><Link to="/about">Our Story</Link></li>
          </ul>
        </div>
        <div>
          <h4>Support</h4>
          <ul>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><a href="#">Shipping Info</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">FAQ</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">© 2026 Chronos Watch Boutique. All rights reserved.</div>
    </footer>
  );
}
