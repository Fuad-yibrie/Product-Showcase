import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  if (!product) {
    console.error("ProductCard: 'product' prop is missing");
    return (
      <div className="product-card error">
        <p>Error: Product data is missing.</p>
      </div>
    );
  }

  const { id, name, price, image, inStock, featured, description } = product;
  const cardClass = `product-card ${!inStock ? 'out-of-stock' : ''}`;

  return (
    <div className={cardClass} data-testid={`product-card-${id}`}>
      {featured && <div className="featured-label">Featured</div>}
      {!inStock && <div className="out-of-stock-badge">Out of stock</div>}
      <div className="image-container">
        {image ? (
          <img src={image} alt={name} className="product-image" />
        ) : (
          <div className="no-image-placeholder">No Image Available</div>
        )}
      </div>
      <div className="product-details">
        <h3 className="product-name">{name}</h3>
        <p className="product-description">{description}</p>
        {price > 10000 && <div className="premium-badge">Premium Product</div>}
        <div className="price-section">
          <span className="product-price">${price.toFixed(2)}</span>
          <span className="stock-status">
            {inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;


