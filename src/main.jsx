
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

import App from './App';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';

import './index.css';
import './styles/layout.css';
import './styles/products.css';
import './styles/product-detail.css';
import './styles/cart.css';
import './styles/admin.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>

    <BrowserRouter>

      <CartProvider>

        <AuthProvider>
          <App />
        </AuthProvider>

      </CartProvider>

    </BrowserRouter>

  </React.StrictMode>
);
