// SearchBar.tsx - Input component for searching products by name or description
// Provides real-time search functionality with clear button

import React from 'react';
import './SearchBar.css';

// Props interface for SearchBar component
interface SearchBarProps {
  onSearch: (searchTerm: string) => void;      // Callback function when search term changes
  placeholder?: string;                        // Optional placeholder text for input
}

const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  placeholder = 'Search products...',
}) => {
  // Local state to manage search input value
  const [searchTerm, setSearchTerm] = React.useState('');

  // Handle input change and trigger search callback
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    onSearch(value);  // Trigger parent component's search function
  };

  // Clear search input and reset search
  const handleClear = () => {
    setSearchTerm('');
    onSearch('');  // Trigger parent to clear filters
  };

  return (
    <div className="search-bar">
      {/* Search input field */}
      <input
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder={placeholder}
        className="search-input"
      />
      
      {/* Clear button - only show when search term is not empty */}
      {searchTerm && (
        <button className="clear-btn" onClick={handleClear}>
          ✕
        </button>
      )}
      
      {/* Search button */}
      <button className="search-btn">🔍</button>
    </div>
  );
};

export default SearchBar;
