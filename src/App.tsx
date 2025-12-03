// App.tsx - Root component of the CityKart application
// Manages view switching between User (Shop) and Admin (Dashboard) views

import React from 'react';
import Header from './components/Header';
import UserView from './pages/UserView';
import AdminView from './pages/AdminView';
import './App.css';

function App() {
  // State to track which view is currently displayed
  const [currentView, setCurrentView] = React.useState<'user' | 'admin'>('user');

  return (
    <div className="app">
      {/* Header with navigation and view switcher */}
      <Header onViewChange={setCurrentView} currentView={currentView} />
      
      {/* Main content area - renders different view based on currentView state */}
      <main className="app-content">
        {currentView === 'user' ? <UserView /> : <AdminView />}
      </main>
    </div>
  );
}

export default App;
