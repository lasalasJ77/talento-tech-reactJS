
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

import {
  addDoc,
  collection,
  doc,
  getDoc,
  updateDoc
} from 'firebase/firestore';

import { db } from '../firebase/config';


const initialFormData = {
  name: '',
  description: '',
  price: '',
  category: '',
  image: '',
  stock: ''
};

const AdminProductForm = () => {
  // Obtenemos el ID desde la URL.
  const { id } = useParams();

  // Estados del formulario.
  const [formData, setFormData] = useState(initialFormData);
  const [loading, setLoading] = useState(false);
  const [loadingProduct, setLoadingProduct] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Si existe un ID, buscamos el producto para editarlo.
  useEffect(() => {
    const loadProduct = async () => {
      if (!id) return;

      setLoadingProduct(true);
      setError('');

      try {
        const productRef = doc(db, 'products', id);
        const productSnapshot = await getDoc(productRef);

        if (!productSnapshot.exists()) {
          setError('El producto que intentás editar no existe.');
          return;
        }

        const productData = productSnapshot.data();

        setFormData({
          name: productData.name ?? '',
          description: productData.description ?? '',
          price: productData.price ?? '',
          category: productData.category ?? '',
          image: productData.image ?? '',
          stock: productData.stock ?? ''
        });

      } catch (error) {
        console.error('Error al cargar el producto:', error);
        setError('No se pudo cargar el producto.');
      } finally {
        setLoadingProduct(false);
      }
    };

    loadProduct();
  }, [id]);

  // Actualizamos el campo que el usuario modifica.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // Creamos o actualizamos el producto.
  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setMessage('');
    setError('');

    try {
      const productData = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock)
      };

      if (id) {
        // Actualizamos el producto existente.
        const productRef = doc(db, 'products', id);

        await updateDoc(productRef, productData);

        setMessage('Producto actualizado correctamente.');

      } else {
        // Creamos un producto nuevo.
        await addDoc(collection(db, 'products'), productData);

        setMessage('Producto creado correctamente.');

        // Limpiamos el formulario.
        setFormData(initialFormData);
      }

    } catch (error) {
      console.error('Error al guardar producto:', error);
      setError('No se pudo guardar el producto. Verificá tus permisos.');
    } finally {
      setLoading(false);
    }
  };

  // Mientras buscamos el producto.
  if (loadingProduct) {
    return (
      <section className="admin-form-container">
        <p>Cargando producto...</p>
      </section>
    );
  }

  return (
    <section className="admin-form-container">

      <h2>
        {id ? 'Editar producto' : 'Nuevo producto'}
      </h2>

      {error && !formData.name && id ? (
        <p role="alert">{error}</p>
      ) : (
        <form onSubmit={handleSubmit}>

          <label htmlFor="name">Nombre</label>
          <input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="description">Descripción</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />

          <label htmlFor="price">Precio</label>
          <input
            id="price"
            name="price"
            type="number"
            min="1"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <label htmlFor="category">Categoría</label>
          <input
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          />

          <label htmlFor="image">URL de imagen</label>
          <input
            id="image"
            name="image"
            type="url"
            value={formData.image}
            onChange={handleChange}
            required
          />

          <label htmlFor="stock">Stock</label>
          <input
            id="stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            value={formData.stock}
            onChange={handleChange}
            required
          />

          <button type="submit" disabled={loading}>
            {loading
              ? 'Guardando...'
              : id
                ? 'Guardar cambios'
                : 'Guardar producto'}
          </button>

          {message && <p role="status">{message}</p>}
          {error && <p role="alert">{error}</p>}

          <Link to="/admin" className="admin-form-back">
            Volver al panel
          </Link>

        </form>
      )}

    </section>
  );
};

export default AdminProductForm;
