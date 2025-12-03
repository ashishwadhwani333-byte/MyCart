// AddProductForm.tsx - Admin form component for adding new products to the store
// Includes form validation and toggle functionality to show/hide the form

import React from 'react';
import { useApp, Product } from '../context/AppContext';
import './AddProductForm.css';

// Props interface for AddProductForm component
interface AddProductFormProps {
  onProductAdded?: () => void;  // Optional callback after product is successfully added
}

const AddProductForm: React.FC<AddProductFormProps> = ({ onProductAdded }) => {
  const { addProduct, categories } = useApp();  // Get addProduct function and categories from context
  
  // State to toggle form visibility
  const [showForm, setShowForm] = React.useState(false);
  
  // State to manage form input values
  const [formData, setFormData] = React.useState({
    name: '',              // Product name
    description: '',       // Product description
    price: '',             // Product price
    category: categories[0]?.name || '',  // Default to first category
    image: '',             // Product image URL (optional)
    rating: '4.0',         // Default rating
    reviews: '0',          // Default review count
  });

  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    // Update specific field in form data
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate required fields
    if (!formData.name.trim() || !formData.description.trim() || !formData.price || !formData.category) {
        
        alert('Please fill in all fields');
      return;
    }

    // Create new product object with proper data types
    const newProduct: Omit<Product, 'id'> = {
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),  // Convert string to number
      category: formData.category,
      image: formData.image || 'https://via.placeholder.com/300x300?text=Product',  // Use placeholder if no image
      rating: parseFloat(formData.rating),  // Convert string to number
      reviews: parseInt(formData.reviews) || 0,  // Convert string to number
    };

    // Add product to context
    addProduct(newProduct);
    
    // Reset form to initial state
    setFormData({
      name: '',
      description: '',
      price: '',
      category: categories[0]?.name || '',
      image: '',
      rating: '4.0',
      reviews: '0',
    });
    
    // Close form
    setShowForm(false);
    
    // Trigger callback
    onProductAdded?.();
    
    // Show success message
    alert('Product added successfully!');
  };

  return (
    <div className="add-product-form-container">
      {/* Toggle button to show/hide form */}
      <button className="toggle-form-btn" onClick={() => setShowForm(!showForm)}>
        {showForm ? '✕ Close' : '+ Add New Product'}
      </button>

      {/* Form - only renders when showForm is true */}
      {showForm && (
        <form className="add-product-form" onSubmit={handleSubmit}>
          <h2>Add New Product</h2>

          {/* Product name input */}
          <div className="form-group">
            <label htmlFor="name">Product Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />
          </div>

          {/* Product description input */}
          <div className="form-group">
            <label htmlFor="description">Description *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter product description"
              rows={3}
              required
            />
          </div>

          {/* Price and category inputs side by side */}
          <div className="form-row">
            {/* Product price input */}
            <div className="form-group">
              <label htmlFor="price">Price ($) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="0.00"
                step="0.01"
                required
              />
            </div>

            {/* Category selection */}
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Rating and reviews inputs side by side */}
          <div className="form-row">
            {/* Product rating input */}
            <div className="form-group">
              <label htmlFor="rating">Rating (0-5)</label>
              <input
                type="number"
                id="rating"
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                min="0"
                max="5"
                step="0.1"
              />
            </div>

            {/* Number of reviews input */}
            <div className="form-group">
              <label htmlFor="reviews">Number of Reviews</label>
              <input
                type="number"
                id="reviews"
                name="reviews"
                value={formData.reviews}
                onChange={handleChange}
                min="0"
              />
            </div>
          </div>

          {/* Product image URL input (optional) */}
          <div className="form-group">
            <label htmlFor="image">Image URL (Optional)</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          {/* Form action buttons */}
          <div className="form-actions">
            {/* Submit button to add product */}
            <button type="submit" className="submit-btn">
              Add Product
            </button>
            {/* Cancel button to close form */}
            <button type="button" className="cancel-btn" onClick={() => setShowForm(false)}>
              Cancel
            </button>

            
            
          </div>
        </form>
      )}
      
    </div>
  );
};

export default AddProductForm;
