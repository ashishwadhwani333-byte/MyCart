// AppContext.tsx - Global state management using React Context API
// This file manages all product data and provides it to the entire application

import React, { ReactNode } from 'react';

// Interface defining the structure of a Product object
export interface Product {
  id: string;              // Unique identifier for the product
  name: string;            // Product name
  description: string;     // Product description
  price: number;           // Price in USD
  category: string;        // Category name (Electronics, Sports, etc.)
  image: string;           // Product image URL
  rating: number;          // Star rating (0-5)
  reviews: number;         // Number of customer reviews
}

// Interface defining the structure of a Category
export interface Category {
  id: string;    // Unique category identifier
  name: string;  // Category name (e.g., "Electronics")
}

// Interface defining all available context functions and state
export interface AppContextType {
  products: Product[];                                    // Array of all products
  categories: Category[];                                 // Array of available categories
  addProduct: (product: Omit<Product, 'id'>) => void;    // Function to add a new product
  deleteProduct: (id: string) => void;                    // Function to delete a product
  updateProduct: (id: string, product: Partial<Product>) => void;  // Function to update a product
}

// Create the context for storing global app state
const AppContext = React.createContext<AppContextType | undefined>(undefined);

// AppProvider component - wraps the app to provide global state to all components
export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // State to manage all products in the store - initialized with sample products
  const [products, setProducts] = React.useState<Product[]>([
    {
      id: '1',
      name: 'Wireless Headphones',
      description: 'High-quality wireless headphones with noise cancellation',
      price: 79.99,
      category: 'Electronics',
      image: 'https://via.placeholder.com/300x300?text=Wireless+Headphones',
      rating: 4.5,
      reviews: 234,
    },
    {
      id: '2',
      name: 'Running Shoes',
      description: 'Comfortable running shoes with superior cushioning',
      price: 89.99,
      category: 'Sports',
      image: 'https://via.placeholder.com/300x300?text=Running+Shoes',
      rating: 4.3,
      reviews: 156,
    },
    {
      id: '3',
      name: 'Smart Watch',
      description: 'Feature-rich smartwatch with fitness tracking',
      price: 199.99,
      category: 'Electronics',
      image: 'https://via.placeholder.com/300x300?text=Smart+Watch',
      rating: 4.6,
      reviews: 512,
    },
    {
      id: '4',
      name: 'Yoga Mat',
      description: 'Non-slip yoga mat perfect for workouts',
      price: 29.99,
      category: 'Sports',
      image: 'https://via.placeholder.com/300x300?text=Yoga+Mat',
      rating: 4.2,
      reviews: 89,
    },
    {
      id: '5',
      name: 'Coffee Maker',
      description: 'Programmable coffee maker for perfect brew',
      price: 49.99,
      category: 'Home',
      image: 'https://via.placeholder.com/300x300?text=Coffee+Maker',
      rating: 4.4,
      reviews: 203,
    },
    {
      id: '6',
      name: 'USB-C Cable',
      description: 'Durable and fast charging USB-C cable',
      price: 12.99,
      category: 'Electronics',
      image: 'https://via.placeholder.com/300x300?text=USB-C+Cable',
      rating: 4.1,
      reviews: 456,
    },
  ]);

  const categories: Category[] = [
    { id: '1', name: 'Electronics' },
    { id: '2', name: 'Sports' },
    { id: '3', name: 'Home' },
    { id: '4', name: 'Fashion' },
    { id: '5', name: 'Books' },
  ];

  // Function to add a new product - generates unique ID using current timestamp
  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),  // Create unique ID from current timestamp
    };
    setProducts([...products, newProduct]);  // Add new product to state array
  };

  // Function to delete a product by filtering it out from the products array
  const deleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));  // Keep all products except the one with matching id
  };

  // Function to update a product - merges updated fields with existing product data
  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(
      products.map((p) => (p.id === id ? { ...p, ...updates } : p))  // Update matching product or keep unchanged
    );
  };

  // Provide all state and functions to child components via Context.Provider
  return (
    <AppContext.Provider value={{ products, categories, addProduct, deleteProduct, updateProduct }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to access app context - throws error if used outside AppProvider
export const useApp = () => {
  const context = React.useContext(AppContext);
  // Ensure the hook is used within AppProvider
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;  // Return context value for use in components
};
