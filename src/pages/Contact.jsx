import React, { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="info-page">
      <p className="section-label" style={{ textAlign: 'left' }}>Get in Touch</p>
      <h1>Contact Us</h1>
      <div className="gold-line" />

      {sent ? (
        <div className="order-success fade-in" style={{ padding: '2rem 0' }}>
          <div className="checkmark">✓</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontWeight: 300, fontSize: '1.8rem' }}>Message Sent</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: '0.8rem' }}>
            Thank you for reaching out. We'll get back to you within 24 hours.
          </p>
        </div>
      ) : (
        <>
          <p>Have a question about a timepiece or need help with your order? We'd love to hear from you.</p>
          <form onSubmit={handleSubmit} style={{ marginTop: '2rem' }}>
            <div className="form-grid">
              <div className="form-group">
                <label>Name</label>
                <input required placeholder="Your name" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" required placeholder="you@example.com" />
              </div>
              <div className="form-group full">
                <label>Subject</label>
                <input required placeholder="How can we help?" />
              </div>
              <div className="form-group full">
                <label>Message</label>
                <textarea rows="5" required placeholder="Tell us more..." style={{
                  width: '100%', padding: '0.75rem 1rem',
                  background: 'var(--bg-card)', color: 'var(--text-primary)',
                  border: '1px solid var(--border)', borderRadius: '4px',
                  fontSize: '0.9rem', resize: 'vertical', fontFamily: 'inherit'
                }} />
              </div>
            </div>
            <button type="submit" className="btn btn-gold" style={{ marginTop: '0.5rem' }}>Send Message</button>
          </form>
        </>
      )}

      <div className="values-grid" style={{ marginTop: '3rem' }}>
        <div className="value-card">
          <div className="icon">📧</div>
          <h3>Email</h3>
          <p>hello@chronos.watch</p>
        </div>
        <div className="value-card">
          <div className="icon">📍</div>
          <h3>Location</h3>
          <p>Tokyo, Japan</p>
        </div>
        <div className="value-card">
          <div className="icon">🕐</div>
          <h3>Hours</h3>
          <p>Mon–Fri, 9AM–6PM JST</p>
        </div>
      </div>
    </div>
  );
}
