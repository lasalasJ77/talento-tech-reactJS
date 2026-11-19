
import { Routes, Route } from 'react-router-dom';

import Layout from './components/layout/Layout';

import Products from './pages/Products';

function Home() {

  return (
    <section className="home-page">

      <span className="home-label">
        BIENVENIDO A TECHSTORE
      </span>

      <h2>
        La tecnología que necesitás,
        <span> en un solo lugar.</span>
      </h2>

      <p>
        Descubrí nuestros productos tecnológicos
        y encontrá todo lo que necesitás.
      </p>

    </section>
  );

}

function App() {

  return (
    <Routes>

      <Route path="/" element={<Layout />}>

        {/* Página principal */}
        <Route index element={<Home />} />

        {/* Catálogo de productos */}
        <Route
          path="productos"
          element={<Products />}
        />

      </Route>

    </Routes>
  );

}

export default App;
