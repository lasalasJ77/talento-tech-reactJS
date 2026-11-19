
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { BrowserRouter } from 'react-router-dom';

import App from './App.jsx';
import './index.css';
import './styles/layout.css';

// Punto de entrada de nuestra aplicación.
createRoot(document.getElementById('root')).render(

  <StrictMode>

    {/* Habilitamos la navegación con React Router */}
    <BrowserRouter>

      <App />

    </BrowserRouter>

  </StrictMode>

);
