import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { itemCount } = useCart();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const isActive = (p) => location.pathname === p ? 'active' : '';

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Chronos</Link>
      <button className="menu-toggle" onClick={() => setOpen(!open)}>
        {open ? '✕' : '☰'}
      </button>
      <ul className={`navbar-links ${open ? 'open' : ''}`}>
        <li><Link to="/" className={isActive('/')} onClick={() => setOpen(false)}>Home</Link></li>
        <li><Link to="/shop" className={isActive('/shop')} onClick={() => setOpen(false)}>Shop</Link></li>
        <li><Link to="/about" className={isActive('/about')} onClick={() => setOpen(false)}>About</Link></li>
        <li><Link to="/contact" className={isActive('/contact')} onClick={() => setOpen(false)}>Contact</Link></li>
        <li>
          <Link to="/cart" className={isActive('/cart')} onClick={() => setOpen(false)}>
            Cart {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </Link>
        </li>
      </ul>
    </nav>
  );
}
