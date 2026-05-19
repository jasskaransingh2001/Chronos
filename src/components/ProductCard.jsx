import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card fade-in">
      <Link to={`/product/${product.id}`}>
        <img
          className="product-card-img"
          src={product.image}
          alt={product.name}
          onError={(e) => { e.target.style.background = 'linear-gradient(135deg, #1a1a1a, #2a2a2a)'; }}
        />
      </Link>
      <div className="product-card-body">
        <div className="product-card-brand">{product.brand}</div>
        <Link to={`/product/${product.id}`}>
          <h3 className="product-card-name">{product.name}</h3>
        </Link>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
          <span className="product-card-price">${product.price.toFixed(2)}</span>
          <button className="btn btn-outline btn-sm" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
        </div>
        <div className="product-card-meta">
          <span className="product-tag">{product.category}</span>
          <span className="product-tag">{product.movementType}</span>
        </div>
      </div>
    </div>
  );
}
