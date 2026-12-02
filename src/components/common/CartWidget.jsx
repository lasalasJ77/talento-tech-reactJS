
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const CartWidget = () => {

  const { getCartQuantity } = useCart();

  const quantity = getCartQuantity();

  return (
    <Link
      to="/carrito"
      className="cart-widget"
      aria-label="Ver carrito de compras"
    >
      <span className="cart-widget-icon">
        🛒
      </span>

      <span className="cart-widget-text">
        Carrito
      </span>

      <span className="cart-widget-count">
        {quantity}
      </span>
    </Link>
  );
};

export default CartWidget;
