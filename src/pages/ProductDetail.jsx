import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then(r => r.json())
      .then(d => { setProduct(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="detail-page"><div className="empty-state"><p>Loading...</p></div></div>;
  if (!product) return <div className="detail-page"><div className="empty-state"><h2>Product not found</h2></div></div>;

  const specs = [
    { label: 'Movement', value: product.movementType },
    { label: 'Case Size', value: product.caseSize },
    { label: 'Strap', value: product.strapMaterial },
    { label: 'Water Resistance', value: product.waterResistance },
    { label: 'Category', value: product.category?.charAt(0).toUpperCase() + product.category?.slice(1) },
    { label: 'In Stock', value: product.stockQuantity > 0 ? `${product.stockQuantity} units` : 'Out of stock' },
  ];

  return (
    <div className="detail-page">
      <div className="breadcrumb">
        <Link to="/">Home</Link><span>›</span>
        <Link to="/shop">Shop</Link><span>›</span>
        <Link to={`/shop?brand=${product.brand?.toLowerCase()}`}>{product.brand}</Link><span>›</span>
        {product.name}
      </div>
      <div className="detail-grid">
        <img className="detail-img fade-in" src={product.image} alt={product.name}
          onError={(e) => { e.target.style.background = 'linear-gradient(135deg, #1a1a1a, #2a2a2a)'; }} />
        <div className="fade-in-delay">
          <div className="detail-brand">{product.brand}</div>
          <h1 className="detail-name">{product.name}</h1>
          <div className="detail-price">${product.price.toFixed(2)}</div>
          <p className="detail-desc">{product.description}</p>
          <div className="specs-grid">
            {specs.map(s => (
              <div className="spec-item" key={s.label}>
                <div className="spec-label">{s.label}</div>
                <div className="spec-value">{s.value}</div>
              </div>
            ))}
          </div>
          <button className="btn btn-gold" style={{ width: '100%' }} onClick={() => addToCart(product)}>
            Add to Cart — ${product.price.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
}
