// AdminView.tsx - Admin dashboard for managing products
// Allows adding, viewing, and deleting products with category filtering

import React from 'react';
import { useApp } from '../context/AppContext';
import AddProductForm from '../components/AddProductForm';
import CategoryFilter from '../components/CategoryFilter';
import ProductList from '../components/ProductList';
import './AdminView.css';

const AdminView: React.FC = () => {
  const { deleteProduct } = useApp();  // Get deleteProduct function from context
  
  // State for selected category filter
  const [selectedCategory, setSelectedCategory] = React.useState<string>();
  
  // State to trigger re-renders when products are added/deleted
  const [refreshKey, setRefreshKey] = React.useState(0);

  // Callback triggered when a new product is successfully added
  const handleProductAdded = () => {
    setRefreshKey((prev) => prev + 1);  // Increment key to force re-render
  };

  // Handle product deletion with confirmation
  const handleDeleteProduct = (id: string) => {
    // Show confirmation dialog
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);  // Delete from context
      setRefreshKey((prev) => prev + 1);  // Trigger re-render
    }
  };

  return (
    <div className="admin-view" key={refreshKey}>
      {/* Admin header section */}
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <p>Manage your products and categories</p>
      </div>

      {/* Main admin content area */}
      <div className="admin-content">
        {/* Left sidebar with category filter */}
        <div className="admin-sidebar">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {/* Main content area with form and products */}
        <main className="admin-main">
          {/* Product form for adding new products */}
          <AddProductForm onProductAdded={handleProductAdded} />
          
          {/* Product list in admin mode (with delete buttons) */}
          <ProductList
            selectedCategory={selectedCategory}
            isAdminView={true}  // Admin view mode
            onDeleteProduct={handleDeleteProduct}
          />
        </main>
      </div>
    </div>
  );
};

export default AdminView;
