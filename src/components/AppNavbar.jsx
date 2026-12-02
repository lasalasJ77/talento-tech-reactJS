
import { useAuth } from '../context/AuthContext';

import NavBar from './layout/NavBar';
import AdminNavbar from './admin/AdminNavbar';

const AppNavbar = () => {
  const { user, isAdmin, loading } = useAuth();

  // Esperamos a que Firebase verifique la sesión.
  if (loading) return null;

  // Si es administrador, mostramos su navegación.
  if (user && isAdmin) {
    return <AdminNavbar />;
  }

  // Para visitantes y clientes.
  return <NavBar />;
};

export default AppNavbar;
