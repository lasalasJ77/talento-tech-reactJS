
import Header from './Header';
import Footer from './Footer';
import { Outlet } from 'react-router-dom';

function Layout() {
  return (
    <div className="app-layout">

      {/* Cabecera y navegación */}
      <Header />

      {/* Contenido principal de cada página */}
      <main className="main-content">
        <div className="page-container">
          {/* Aquí se mostrará la página actual */}
          <Outlet />
        </div>
      </main>

      {/* Pie de página */}
      <Footer />

    </div>
  );
}

export default Layout;
