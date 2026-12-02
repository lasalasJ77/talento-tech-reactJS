
import { useEffect, useState } from 'react';

import { useParams } from 'react-router-dom';

import { doc, onSnapshot } from 'firebase/firestore';

import { db } from '../../firebase/config';

import ItemDetail from './itemDetail';

const ItemDetailContainer = () => {

  // Obtenemos el identificador desde la URL.
  const { id } = useParams();

  // Estado del producto.
  const [product, setProduct] = useState(null);

  // Estado de carga.
  const [loading, setLoading] = useState(true);

  // Estado de error.
  const [error, setError] = useState(null);

  useEffect(() => {

    // Reiniciamos los estados cuando cambia el ID.
    setLoading(true);
    setError(null);
    setProduct(null);

    // Referencia al documento solicitado.
    const productReference = doc(db, 'products', id);

    // Nos suscribimos al documento.
    const unsubscribe = onSnapshot(
      productReference,

      (documentSnapshot) => {

        // Verificamos si el documento existe.
        if (!documentSnapshot.exists()) {

          setProduct(null);

          setError('El producto solicitado no existe.');

          setLoading(false);

          return;
        }

        // Obtenemos los datos del documento.
        const productData = {
          id: documentSnapshot.id,
          ...documentSnapshot.data()
        };

        // Actualizamos el estado.
        setProduct(productData);

        setLoading(false);

        setError(null);
      },

      (error) => {

        console.error('Error al obtener el producto:', error);

        setError('No se pudo cargar el producto.');

        setLoading(false);
      }
    );

    // Cancelamos la suscripción al cambiar de producto
    // o al desmontar el componente.
    return () => {
      unsubscribe();
    };

  }, [id]);

  if (loading) {
    return <p>Cargando producto...</p>;
  }

  if (error) {
    return <p role="alert">{error}</p>;
  }

  if (!product) {
    return <p>Producto no encontrado.</p>;
  }

  return (
    <ItemDetail product={product} />
  );
};

export default ItemDetailContainer;
