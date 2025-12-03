# CityKart - E-Commerce Application

A modern e-commerce application built with React and TypeScript, similar to Flipkart. This application includes both a user shopping interface and an admin panel for managing products.

## Features

### User View (Shop)
- Browse all products from the store
- Filter products by category
- Search products by name and description
- View product details including price, rating, and reviews
- Responsive grid layout that adapts to different screen sizes
- Add to cart functionality (UI ready)

### Admin View (Admin Dashboard)
- Add new products with detailed information
- Organize products by category
- View all products in the inventory
- Delete products from the store
- Filter products by category in admin view
- Form validation for product creation

### Global Features
- Context API for state management
- Category-based filtering
- Search functionality across products
- Responsive design (mobile, tablet, desktop)
- Clean and intuitive UI
- Modern styling with smooth animations

## Project Structure

```
src/
├── components/
│   ├── Header.tsx              # Navigation header
│   ├── ProductCard.tsx         # Individual product card component
│   ├── ProductList.tsx         # Grid of product cards
│   ├── SearchBar.tsx           # Search input component
│   ├── CategoryFilter.tsx      # Category filter sidebar
│   ├── AddProductForm.tsx      # Admin form to add products
│   └── [Component].css         # Corresponding CSS files
├── pages/
│   ├── UserView.tsx            # User shopping interface
│   ├── AdminView.tsx           # Admin dashboard
│   └── [View].css              # Corresponding CSS files
├── context/
│   └── AppContext.tsx          # Global state management
├── App.tsx                     # Main application component
├── App.css                     # Global styles
├── main.tsx                    # Application entry point
└── index.css                   # Root styles
```

## Technologies Used

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **CSS 3** - Styling (no external CSS framework)

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Clone or download the project**
```bash
cd CityKart
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build

## How to Use

### User View
1. Click the "🏪 Shop" button in the header to access the user shopping interface
2. Use the search bar to find specific products
3. Filter products by category from the left sidebar
4. View product details, ratings, and prices
5. Click "Add to Cart" to add items (UI functionality ready for implementation)

### Admin View
1. Click the "⚙️ Admin" button in the header to access the admin dashboard
2. Click "+ Add New Product" to open the product form
3. Fill in all product details:
   - Product Name (required)
   - Description (required)
   - Price (required)
   - Category (required)
   - Image URL (optional)
   - Rating (0-5)
   - Number of Reviews
4. Click "Add Product" to add the product to the store
5. View all products in the admin panel
6. Click "Delete" on any product to remove it from the store
7. Use the category filter to view products by category

## Sample Products

The application comes with 6 sample products pre-loaded:
- Wireless Headphones (Electronics)
- Running Shoes (Sports)
- Smart Watch (Electronics)
- Yoga Mat (Sports)
- Coffee Maker (Home)
- USB-C Cable (Electronics)

You can delete these and add your own products using the admin panel.

## Product Categories

The application includes the following categories:
- Electronics
- Sports
- Home
- Fashion
- Books

## Future Enhancements

- Shopping cart functionality
- User authentication
- Payment gateway integration
- Order history and tracking
- Product reviews and ratings submission
- Wishlist feature
- Product filters (price range, rating, etc.)
- Inventory management
- Analytics and reporting
- Persistent storage with backend database

## CSS Styling

The application uses pure CSS with modern features:
- CSS Grid for responsive layouts
- CSS Flexbox for component alignment
- CSS Variables for consistent theming
- Smooth transitions and animations
- Mobile-first responsive design

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## License

This project is open source and available under the MIT License.

## Author

Created as a complete e-commerce solution template using React and TypeScript.
