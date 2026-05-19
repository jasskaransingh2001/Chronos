import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, total, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="empty-state">
          <h2>Your cart is empty</h2>
          <p>Discover our curated collection of timepieces</p>
          <Link to="/shop" className="btn btn-gold" style={{ marginTop: '1.5rem' }}>Browse Watches</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1 className="page-title">Your Cart</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{items.length} item{items.length !== 1 ? 's' : ''}</p>
      {items.map(item => (
        <div className="cart-item fade-in" key={item.id}>
          <img className="cart-item-img" src={item.image} alt={item.name}
            onError={(e) => { e.target.style.background = 'linear-gradient(135deg, #1a1a1a, #2a2a2a)'; }} />
          <div>
            <div className="cart-item-brand">{item.brand}</div>
            <div className="cart-item-name">{item.name}</div>
            <div className="cart-item-price">${item.price.toFixed(2)}</div>
            <div className="cart-qty">
              <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
          </div>
          <div className="cart-actions">
            <div style={{ fontWeight: 600, color: 'var(--gold-light)', marginBottom: '0.5rem' }}>
              ${(item.price * item.quantity).toFixed(2)}
            </div>
            <button className="btn btn-danger btn-sm" onClick={() => removeItem(item.id)}>Remove</button>
          </div>
        </div>
      ))}
      <div className="cart-summary">
        <div className="cart-total">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
        <Link to="/checkout" className="btn btn-gold" style={{ width: '100%' }}>Proceed to Checkout</Link>
      </div>
    </div>
  );
}
