
import { NavLink } from 'react-router-dom';

import CartWidget from '../common/CartWidget';

function NavBar() {
  return (
    <nav className="navbar">

      {/* Enlaces de navegación */}
      <div className="navbar-links">

        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
          end
        >
          Inicio
        </NavLink>

        <NavLink
          to="/productos"
          className={({ isActive }) =>
            isActive ? 'nav-link active' : 'nav-link'
          }
        >
          Productos
        </NavLink>

      </div>

      {/* Acceso al carrito */}
      <NavLink
        to="/carrito"
        className="cart-link"
        aria-label="Ver carrito de compras"
      >
        <CartWidget />
      </NavLink>

    </nav>
  );
}

export default NavBar;
