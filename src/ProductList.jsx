import React from 'react';
import ProductCard from './productCard.jsx';
import './ProductList.css';

const ProductList = ({ products }) => {
  if (!products || products.length === 0) {
    return (
      <div className="no-products-message">
        <h3>No products available</h3>
        <p>Please check back later.</p>
      </div>
    );
  }

  return (
    <div className="product-list-container">
      <h2 className="product-list-title">Our Products ({products.length})</h2>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductList;
