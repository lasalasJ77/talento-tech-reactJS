
import NavBar from './NavBar';

function Header() {
  return (
    <header className="header">

      {/* Identidad de la tienda */}
      <div className="header-brand">

        <div className="brand-icon">
          ⚡
        </div>

        <div className="brand-info">
          <h1>TechStore</h1>
          <span>Tecnología para conectar tu mundo</span>
        </div>

      </div>

      {/* Navegación principal */}
      <NavBar />

    </header>
  );
}

export default Header;
