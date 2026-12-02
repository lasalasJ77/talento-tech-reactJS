import { Routes, Route } from "react-router-dom";

import Layout from "./components/layout/Layout";

import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import AdminLogin from "./pages/AdminLogin";

import AdminPanel from "./pages/AdminPanel";
import AdminProductForm from "./pages/AdminProductForm";

import AdminLayout from "./components/admin/AdminLayout";
import ProtectedRoute from "./components/admin/ProtectedRoute";

import './styles/admin.css';
import './styles/admin-form.css';

function App() {
  return (
    <Routes>
      {/* Rutas públicas */}
      <Route path="/" element={<Layout />}>
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route index element={<Products />} />

        <Route path="productos" element={<Products />} />

        <Route path="producto/:id" element={<ProductDetail />} />

        <Route path="carrito" element={<Cart />} />
      </Route>

      {/* Ruta de acceso administrativo */}
      {/* Administración: rutas protegidas */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminPanel />} />

        <Route path="productos/nuevo" element={<AdminProductForm />} />
        <Route path="productos/editar/:id" element={<AdminProductForm />} />
      </Route>
    </Routes>
  );
}

export default App;
