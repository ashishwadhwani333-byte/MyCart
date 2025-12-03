// ProductCard.tsx - Displays individual product information in a card format
// Used in both user view (with Add to Cart) and admin view (with Delete button)

import React from 'react';
import './ProductCard.css';
import { Product } from '../context/AppContext';

// Props interface for ProductCard component
interface ProductCardProps {
  product: Product;                        // Product data to display
  onDelete?: (id: string) => void;        // Optional callback for deleting product (admin only)
  isAdminView?: boolean;                   // Flag to show admin-specific UI
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onDelete, isAdminView = false }) => {
  return (
    <div className="product-card">
      {/* Product image section with category badge */}
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {/* Category label displayed as a badge in top-right */}
        <div className="category-badge">{product.category}</div>
      </div>

      {/* Product information section */}
      <div className="product-content">
        {/* Product name - truncated with ellipsis if too long */}
        <h3 className="product-name">{product.name}</h3>
        
        {/* Product description - truncated to 2 lines */}
        <p className="product-description">{product.description}</p>
        
        {/* Star rating display and review count */}
        <div className="product-rating">
          {/* Display full stars based on rating */}
          <div className="stars">
            {'★'.repeat(Math.floor(product.rating))}
            {product.rating % 1 !== 0 && '★'}
          </div>
          {/* Show numerical rating */}
          <span className="rating-value">{product.rating}</span>
          {/* Show number of reviews */}
          <span className="reviews-count">({product.reviews})</span>
        </div>

        {/* Product footer with price and action button */}
        <div className="product-footer">
          <div className="product-price">
            {/* Display price in USD format */}
            <span className="price">${product.price.toFixed(2)}</span>
          </div>
          
          {/* Admin view: Show delete button */}
          {isAdminView && onDelete && (
            <button className="delete-btn" onClick={() => onDelete(product.id)}>
              Delete
            </button>
          )}
          
          {/* User view: Show add to cart button */}
          {!isAdminView && (
            <button className="add-to-cart-btn">Add to Cart</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
