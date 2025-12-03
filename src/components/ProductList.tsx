// ProductList.tsx - Grid component that displays multiple product cards
// Handles filtering by category and search term

import React from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from './ProductCard';
import './ProductList.css';

// Props interface for ProductList component
interface ProductListProps {
  selectedCategory?: string;           // Optional category filter
  searchTerm?: string;                 // Optional search term filter
  isAdminView?: boolean;               // Flag to display admin-specific UI
  onDeleteProduct?: (id: string) => void;  // Optional callback for deleting products
}

const ProductList: React.FC<ProductListProps> = ({
  selectedCategory,
  searchTerm = '',
  isAdminView = false,
  onDeleteProduct,
}) => {
  const { products } = useApp();  // Get all products from global context

  // Filter products based on category and search term
  const filteredProducts = products.filter((product) => {
    // Check if product matches selected category (or no filter if undefined)
    const categoryMatch = !selectedCategory || product.category === selectedCategory;
    
    // Check if product name or description matches search term
    const searchMatch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Return product only if both conditions match
    return categoryMatch && searchMatch;
  });

  // Display empty state if no products match filters
  if (filteredProducts.length === 0) {
    return (
      <div className="empty-state">
        <p>No products found. {isAdminView && 'Add your first product!'}</p>
      </div>
    );
  }

  // Render grid of product cards
  return (
    <div className="product-list">
      {filteredProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isAdminView={isAdminView}
          onDelete={onDeleteProduct}
        />
      ))}
    </div>
  );
};

export default ProductList;
