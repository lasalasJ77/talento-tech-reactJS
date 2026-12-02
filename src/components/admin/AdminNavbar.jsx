
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const AdminNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <header className="admin-navbar">
      <h1>TechStore | Administración</h1>

      <nav>
        <Link to="/admin">Panel</Link>
        <Link to="/admin/productos/nuevo">Nuevo producto</Link>
      </nav>

      <div className="admin-navbar-user">
        <span>{user?.email}</span>

        <button
          className="admin-logout-button"
          onClick={handleLogout}
        >
          Cerrar sesión
        </button>
      </div>
    </header>
  );
};

export default AdminNavbar;
