
import { useEffect, useState } from 'react';

import ItemList from './ItemList';

function ItemListContainer() {

  // Estado que almacena los productos.
  const [products, setProducts] = useState([]);

  // Estado que indica si estamos cargando.
  const [loading, setLoading] = useState(true);

  // Estado que almacena posibles errores.
  const [error, setError] = useState(null);

  // Ejecutamos el efecto cuando se monta
  // el componente.
  useEffect(() => {

    // Creamos un controlador para cancelar
    // la petición si el componente se desmonta.
    const controller = new AbortController();

    // Función asincrónica para obtener productos.
    const getProducts = async () => {

      try {

        setLoading(true);
        setError(null);

        // Solicitamos los productos al archivo JSON.
        const response = await fetch(
          '/data/productos.json',
          { signal: controller.signal }
        );

        // Verificamos que la respuesta sea correcta.
        if (!response.ok) {
          throw new Error(
            'No se pudieron obtener los productos.'
          );
        }

        // Convertimos la respuesta a formato JSON.
        const data = await response.json();

        // Guardamos los productos en el estado.
        setProducts(data);

      } catch (error) {

        // Ignoramos los errores de cancelación.
        if (error.name !== 'AbortError') {
          setError(error.message);
        }

      } finally {

        // Finalizamos la carga si no se canceló
        // la petición.
        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }

    };

    // Ejecutamos la función.
    getProducts();

    // Limpieza del efecto.
    return () => {
      controller.abort();
    };

  }, []);

  // Mientras obtenemos los productos.
  if (loading) {
    return <p>Cargando productos...</p>;
  }

  // Si ocurrió un error.
  if (error) {
    return <p>Error: {error}</p>;
  }

  // Si no existen productos.
  if (products.length === 0) {
    return <p>No hay productos disponibles.</p>;
  }

  // Mostramos el catálogo.
  return (
    <section className="products-section">

      <div className="products-heading">

        <span>CATÁLOGO</span>

        <h2>Nuestros productos</h2>

        <p>
          Descubrí nuestra selección de productos tecnológicos.
        </p>

      </div>

      <ItemList products={products} />

    </section>
  );
}

export default ItemListContainer;
