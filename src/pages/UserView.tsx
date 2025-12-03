// UserView.tsx - Main shopping interface for end users
// Displays products with search and category filtering options

import React from 'react';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import ProductList from '../components/ProductList';
import './UserView.css';

const UserView: React.FC = () => {
  // State for selected category filter (undefined = show all)
  const [selectedCategory, setSelectedCategory] = React.useState<string>();
  
  // State for search term
  const [searchTerm, setSearchTerm] = React.useState('');

  return (
    <div className="user-view">
      {/* Search bar section at the top */}
      <div className="search-section">
        <SearchBar onSearch={setSearchTerm} />
      </div>

      {/* Main content area with sidebar and products */}
      <div className="main-content">
        {/* Left sidebar with category filter */}
        <aside className="sidebar">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </aside>

        {/* Main content area with product list */}
        <main className="content">
          <ProductList
            selectedCategory={selectedCategory}
            searchTerm={searchTerm}
            isAdminView={false}  // User view mode
          />
        </main>
      </div>
    </div>
  );
};

export default UserView;
