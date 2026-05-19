import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const [order, setOrder] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', address: '', city: '', zipCode: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, customer: form, total })
      });
      const data = await res.json();
      setOrder(data.order);
      clearCart();
    } catch {
      alert('Order failed. Please try again.');
    }
    setSubmitting(false);
  };

  if (order) {
    return (
      <div className="checkout-page">
        <div className="order-success fade-in">
          <div className="checkmark">✓</div>
          <h1 className="page-title">Order Confirmed</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '1rem 0' }}>
            Thank you, {order.customer.name}! Your order <strong style={{ color: 'var(--gold)' }}>#{order.id.slice(0,8)}</strong> has been placed.
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
            Total: <strong style={{ color: 'var(--gold-light)' }}>${order.total.toFixed(2)}</strong>
          </p>
          <Link to="/shop" className="btn btn-outline">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <div className="empty-state">
          <h2>Nothing to checkout</h2>
          <Link to="/shop" className="btn btn-gold" style={{ marginTop: '1rem' }}>Browse Watches</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <h1 className="page-title">Checkout</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
        {items.length} item{items.length !== 1 ? 's' : ''} · Total: <strong style={{ color: 'var(--gold-light)' }}>${total.toFixed(2)}</strong>
      </p>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Full Name *</label>
            <input name="name" required value={form.name} onChange={handleChange} placeholder="John Doe" />
          </div>
          <div className="form-group">
            <label>Email *</label>
            <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder="john@example.com" />
          </div>
          <div className="form-group">
            <label>Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
          </div>
          <div className="form-group">
            <label>City</label>
            <input name="city" value={form.city} onChange={handleChange} placeholder="New York" />
          </div>
          <div className="form-group full">
            <label>Address *</label>
            <input name="address" required value={form.address} onChange={handleChange} placeholder="123 Watch Street, Suite 4" />
          </div>
          <div className="form-group">
            <label>Zip Code</label>
            <input name="zipCode" value={form.zipCode} onChange={handleChange} placeholder="10001" />
          </div>
        </div>
        <button type="submit" className="btn btn-gold" style={{ width: '100%', marginTop: '1.5rem' }} disabled={submitting}>
          {submitting ? 'Placing Order...' : `Place Order — $${total.toFixed(2)}`}
        </button>
      </form>
    </div>
  );
}
