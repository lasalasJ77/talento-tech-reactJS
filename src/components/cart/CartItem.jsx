
const CartItem = ({ item, onRemove, onUpdateQuantity }) => {

  // Calcular subtotal.
  const subtotal = item.price * item.quantity;

  // Formatear importes.
  const formatPrice = (price) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <article className="cart-item">

      <img
        src={item.image}
        alt={item.name}
        className="cart-item-image"
      />

      <div className="cart-item-info">

        <h3>{item.name}</h3>

        <p>Precio unitario: {formatPrice(item.price)}</p>

        {/* Controles de cantidad */}
        <div className="quantity-selector">

          <button
            type="button"
            onClick={() =>
              onUpdateQuantity(item.id, item.quantity - 1)
            }
            disabled={item.quantity <= 1}
          >
            -
          </button>

          <span>{item.quantity}</span>

          <button
            type="button"
            onClick={() =>
              onUpdateQuantity(item.id, item.quantity + 1)
            }
            disabled={item.quantity >= item.stock}
          >
            +
          </button>

        </div>

        <p>Subtotal: {formatPrice(subtotal)}</p>

        <button
          type="button"
          onClick={() => onRemove(item.id)}
        >
          Eliminar
        </button>

      </div>

    </article>
  );
};

export default CartItem;
