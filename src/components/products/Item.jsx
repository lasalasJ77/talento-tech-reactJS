
import { Link } from 'react-router-dom';

function Item({ product }) {

  // Formateamos el precio para mostrarlo
  // utilizando la moneda argentina.
  const formattedPrice = new Intl.NumberFormat(
    'es-AR',
    {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    }
  ).format(product.price);

  return (
    <article className="product-card">

      {/* Imagen del producto */}
      <div className="product-image-container">

        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />

      </div>

      {/* Información del producto */}
      <div className="product-info">

        <span className="product-category">
          {product.category}
        </span>

        <h3 className="product-name">
          {product.name}
        </h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-footer">

          <span className="product-price">
            {formattedPrice}
          </span>

          <Link
            to={`/producto/${product.id}`}
            className="product-button"
          >
            Ver detalle
          </Link>

        </div>

      </div>

    </article>
  );
}

export default Item;
