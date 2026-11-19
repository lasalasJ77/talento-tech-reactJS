
function CartWidget() {
  // Por ahora mostramos cero productos.
  // Más adelante obtendremos este valor
  // directamente desde CartContext.

  const cartQuantity = 0;

  return (
    <div className="cart-widget">
      <span className="cart-icon" aria-hidden="true">
        🛒
      </span>

      <span className="cart-counter">
        {cartQuantity}
      </span>
    </div>
  );
}

export default CartWidget;
