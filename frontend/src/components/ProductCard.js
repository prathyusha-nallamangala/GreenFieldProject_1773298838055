import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const defaultImage = 'https://via.placeholder.com/300x200?text=No+Image';

  return (
    <div className="product-card">
      <img src={product.images[0] || defaultImage} alt={product.name} className="product-image" />
      <div className="product-details">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <p className="product-description">{product.description.substring(0, 100)}...</p>
        <p className="product-category">Category: {product.category}</p>
        {product.stock <= 5 && product.stock > 0 && (
          <p className="product-stock low-stock">Low Stock: {product.stock} left!</p>
        )}
        {product.stock === 0 && (
          <p className="product-stock out-of-stock">Out of Stock</p>
        )}
        {product.stock > 5 && (
          <p className="product-stock in-stock">In Stock</p>
        )}
        <button className="add-to-cart-button">Add to Cart</button>
      </div>
    </div>
  );
};

export default ProductCard;
