// ProductCard.IMPROVED.tsx - Enhanced version with accessibility and better image handling
// Displays individual product information in a card format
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
  // IMPROVEMENT: State to track image loading errors
  const [imageError, setImageError] = React.useState(false);

  // IMPROVEMENT: Handle image loading error with fallback
  const handleImageError = () => {
    setImageError(true);
  };

  // Fallback image URL
  const imageSrc = imageError 
    ? 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22300%22%3E%3Crect fill=%22%23f5f5f5%22 width=%22300%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22 font-size=%2218%22 fill=%22%23999%22%3EImage Not Available%3C/text%3E%3C/svg%3E'
    : product.image;

  return (
    <div className="product-card">
      {/* Product image section with category badge */}
      <div className="product-image">
        {/* IMPROVEMENT: Added onError handler for broken images */}
        <img 
          src={imageSrc} 
          alt={product.name}
          onError={handleImageError}
          loading="lazy"  // IMPROVEMENT: Lazy loading for performance
        />
        {/* Category label displayed as a badge in top-right */}
        <div className="category-badge" aria-label={`Category: ${product.category}`}>
          {product.category}
        </div>
      </div>

      {/* Product information section */}
      <div className="product-content">
        {/* Product name - truncated with ellipsis if too long */}
        <h3 className="product-name">{product.name}</h3>
        
        {/* Product description - truncated to 2 lines */}
        <p className="product-description">{product.description}</p>
        
        {/* Star rating display and review count */}
        <div className="product-rating" aria-label={`${product.rating} out of 5 stars, ${product.reviews} reviews`}>
          {/* Display full stars based on rating */}
          <div className="stars" aria-hidden="true">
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
            <button 
              className="delete-btn" 
              onClick={() => onDelete(product.id)}
              aria-label={`Delete ${product.name}`}  // IMPROVEMENT: Accessibility
            >
              Delete
            </button>
          )}
          
          {/* User view: Show add to cart button */}
          {!isAdminView && (
            <button 
              className="add-to-cart-btn"
              aria-label={`Add ${product.name} to cart`}  // IMPROVEMENT: Accessibility
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
