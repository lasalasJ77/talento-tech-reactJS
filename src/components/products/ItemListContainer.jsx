import { useEffect, useState } from "react";

import { collection, onSnapshot } from "firebase/firestore";

import { db } from "../../firebase/config";

import ItemList from "./ItemList";

const ItemListContainer = () => {
  // Estado de los productos.
  const [products, setProducts] = useState([]);

  // Estado de carga.
  const [loading, setLoading] = useState(true);

  // Estado de error.
  const [error, setError] = useState(null);

  useEffect(() => {
    // Referencia a la colección de productos.
    const productsCollection = collection(db, "products");

    // Nos suscribimos a los cambios de Firestore.
    const unsubscribe = onSnapshot(
      productsCollection,

      // Se ejecuta cuando recibimos información.
      (snapshot) => {
        const productsData = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data(),
        }));

        setProducts(productsData);
        setLoading(false);
        setError(null);
      },

      // Se ejecuta cuando ocurre un error.
      (error) => {
        console.error("Error al obtener productos:", error);

        setError("No se pudieron cargar los productos.");

        setLoading(false);
      },
    );

    // Cancelamos la suscripción al desmontar el componente.
    return () => {
      unsubscribe();
    };
  }, []);

  // Estado de carga.
  if (loading) {
    return <p>Cargando productos...</p>;
  }

  // Estado de error.
  if (error) {
    return <p role="alert">{error}</p>;
  }

  // Si no hay productos.
  if (products.length === 0) {
    return <p>No hay productos disponibles.</p>;
  }

  return (
    <section className="products-container">
      <h2>Nuestros productos</h2>

      <ItemList products={products} />
    </section>
  );
};

export default ItemListContainer;
