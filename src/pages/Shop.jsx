import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();

  const brand = searchParams.get('brand') || '';
  const category = searchParams.get('category') || '';
  const sort = searchParams.get('sort') || '';
  const search = searchParams.get('search') || '';

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (brand) params.set('brand', brand);
    if (category) params.set('category', category);
    if (sort) params.set('sort', sort);
    if (search) params.set('search', search);
    fetch(`/api/products?${params}`)
      .then(r => r.json())
      .then(d => { setProducts(d.products || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [brand, category, sort, search]);

  const updateFilter = (key, val) => {
    const p = new URLSearchParams(searchParams);
    if (val) p.set(key, val); else p.delete(key);
    setSearchParams(p);
  };

  return (
    <div className="shop-layout">
      <aside className="filters-panel">
        <h2 className="filters-title">Filters</h2>
        <div className="filter-group">
          <label>Search</label>
          <input type="text" placeholder="Search watches..." value={search}
            onChange={e => updateFilter('search', e.target.value)} />
        </div>
        <div className="filter-group">
          <label>Brand</label>
          <select value={brand} onChange={e => updateFilter('brand', e.target.value)}>
            <option value="">All Brands</option>
            <option value="casio">Casio</option>
            <option value="seiko">Seiko</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Category</label>
          <select value={category} onChange={e => updateFilter('category', e.target.value)}>
            <option value="">All Categories</option>
            <option value="digital">Digital</option>
            <option value="analog">Analog</option>
            <option value="sports">Sports</option>
            <option value="dress">Dress</option>
            <option value="automatic">Automatic</option>
          </select>
        </div>
        <div className="filter-group">
          <label>Sort By</label>
          <select value={sort} onChange={e => updateFilter('sort', e.target.value)}>
            <option value="">Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="name-asc">Name: A → Z</option>
            <option value="name-desc">Name: Z → A</option>
          </select>
        </div>
        {(brand || category || sort || search) && (
          <button className="btn btn-outline btn-sm" style={{ width: '100%' }}
            onClick={() => setSearchParams({})}>
            Clear All Filters
          </button>
        )}
      </aside>

      <div>
        <div className="shop-header">
          <div>
            <h1 className="page-title">
              {brand ? `${brand.charAt(0).toUpperCase() + brand.slice(1)} Collection` : 'All Watches'}
            </h1>
            <span className="shop-count">{products.length} timepiece{products.length !== 1 ? 's' : ''}</span>
          </div>
        </div>
        {loading ? (
          <div className="empty-state"><p>Loading collection...</p></div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <h2>No watches found</h2>
            <p>Try adjusting your filters</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
