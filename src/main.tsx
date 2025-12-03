// main.tsx - Application entry point
// Renders the React app into the DOM and wraps it with AppProvider context

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { AppProvider } from './context/AppContext.tsx'
import './index.css'

// Mount React app to DOM element with id "root"
// Wrap entire app with AppProvider to enable global state management
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* AppProvider makes global state available to all child components */}
    <AppProvider>
      <App />
    </AppProvider>
  </React.StrictMode>,
)
