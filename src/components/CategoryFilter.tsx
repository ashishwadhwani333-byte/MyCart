// CategoryFilter.tsx - Sidebar component for filtering products by category
// Displays all available categories as clickable buttons

import React from 'react';
import { useApp } from '../context/AppContext';
import './CategoryFilter.css';

// Props interface for CategoryFilter component
interface CategoryFilterProps {
  onCategoryChange: (category: string | undefined) => void;  // Callback when category is selected
  selectedCategory?: string;                                  // Current selected category
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  onCategoryChange,
  selectedCategory,
}) => {
  // Get all available categories from global context
  const { categories } = useApp();

  return (
    <div className="category-filter">
      <h3>Categories</h3>
      <div className="category-list">
        {/* "All Categories" button - clears the category filter */}
        <button
          className={`category-btn ${!selectedCategory ? 'active' : ''}`}
          onClick={() => onCategoryChange(undefined)}
        >
          All Categories
        </button>
        
        {/* Render a button for each category */}
        {categories.map((category) => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.name ? 'active' : ''}`}
            onClick={() => onCategoryChange(category.name)}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
