
import { useState } from 'react';
import { useCart } from '../../context/CartContext';

const ItemDetail = ({ product }) => {

  // Cantidad seleccionada por el usuario.
  const [quantity, setQuantity] = useState(1);

  // Mensaje de confirmación o error.
  const [message, setMessage] = useState('');

  // Accedemos a la función global del carrito.
  const { addToCart } = useCart();

  // Incrementar cantidad respetando el stock.
  const increaseQuantity = () => {

    if (quantity < product.stock) {
      setQuantity((previousQuantity) => previousQuantity + 1);
    }
  };

  // Disminuir cantidad sin permitir valores menores a 1.
  const decreaseQuantity = () => {

    if (quantity > 1) {
      setQuantity((previousQuantity) => previousQuantity - 1);
    }
  };

  // Agregar el producto seleccionado al carrito.
  const handleAddToCart = () => {

    const result = addToCart(product, quantity);

    setMessage(result.message);
  };

  // Formatear el precio.
  const formattedPrice = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
  }).format(product.price);

  return (
    <article className="product-detail">

      <img
        src={product.image}
        alt={product.name}
        className="product-detail-image"
      />

      <div className="product-detail-info">

        <span>{product.category}</span>

        <h1>{product.name}</h1>

        <p>{product.description}</p>

        <h2>{formattedPrice}</h2>

        <p>Stock disponible: {product.stock}</p>

        {/* Selector de cantidad */}
        <div className="quantity-selector">

          <button
            type="button"
            onClick={decreaseQuantity}
            disabled={quantity <= 1}
          >
            -
          </button>

          <span>{quantity}</span>

          <button
            type="button"
            onClick={increaseQuantity}
            disabled={quantity >= product.stock}
          >
            +
          </button>

        </div>

        {/* Agregar al carrito */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
        >
          Agregar al carrito
        </button>

        {/* Mostrar resultado de la operación */}
        {message && (
          <p role="status">
            {message}
          </p>
        )}

      </div>

    </article>
  );
};

export default ItemDetail;
