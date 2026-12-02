
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  collection,
  onSnapshot,
  deleteDoc,
  doc
} from 'firebase/firestore';

import { db } from '../firebase/config';

// import './../styles/admin.css';

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const productsCollection = collection(db, 'products');

    const unsubscribe = onSnapshot(
      productsCollection,
      (snapshot) => {
        const productsData = snapshot.docs.map((document) => ({
          id: document.id,
          ...document.data()
        }));

        setProducts(productsData);
        setLoading(false);
        setError('');
      },
      (error) => {
        console.error('Error al obtener productos:', error);
        setError('No se pudieron cargar los productos.');
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleDelete = async (productId) => {
    const confirmed = window.confirm(
      '¿Estás seguro de que deseas eliminar este producto definitivamente?'
    );

    if (!confirmed) return;

    try {
      await deleteDoc(doc(db, 'products', productId));
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      alert('No se pudo eliminar el producto.');
    }
  };

  return (
    <main className="admin-page">
      <section className="admin-header">
        <div>
          <span className="admin-eyebrow">TECHSTORE / ADMINISTRACIÓN</span>
          <h1>Panel de administración</h1>
          <p>Gestioná los productos de tu tienda.</p>
        </div>

        <Link
          to="/admin/productos/nuevo"
          className="admin-add-button"
        >
          <span>+</span> Agregar producto
        </Link>
      </section>

      <section className="admin-stats">
        <article className="admin-stat-card">
          <div className="admin-stat-icon">📦</div>
          <div>
            <span>Total de productos</span>
            <strong>{products.length}</strong>
          </div>
        </article>

        <article className="admin-stat-card">
          <div className="admin-stat-icon">🛒</div>
          <div>
            <span>Estado del catálogo</span>
            <strong className="admin-status">En línea</strong>
          </div>
        </article>
      </section>

      <section className="admin-products-card">
        <div className="admin-products-header">
          <div>
            <h2>Productos registrados</h2>
            <p>Administrá los productos disponibles en la tienda.</p>
          </div>

          <span className="admin-counter">
            {products.length} productos
          </span>
        </div>

        {loading && (
          <p className="admin-message">Cargando productos...</p>
        )}

        {error && (
          <p className="admin-error">{error}</p>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="admin-empty">
            <span>📦</span>
            <h3>No hay productos todavía</h3>
            <p>Agregá tu primer producto para comenzar.</p>
            <Link to="/admin/productos/nuevo">
              Agregar producto
            </Link>
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Producto</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="admin-product-name">
                        {product.title || product.name || 'Sin nombre'}
                      </div>
                      <small>ID: {product.id}</small>
                    </td>

                    <td className="admin-price">
                      ${product.price ?? '—'}
                    </td>

                    <td>
                      <span className="admin-stock">
                        {product.stock ?? '—'}
                      </span>
                    </td>
                    <td>
                      <div className="admin-actions">
                        <Link
                          to={`/admin/productos/editar/${product.id}`}
                          className="admin-edit-button"
                        >
                          Editar
                        </Link>

                        <button
                          className="admin-delete-button"
                          onClick={() => handleDelete(product.id)}
                        >
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
};

export default AdminPanel;
