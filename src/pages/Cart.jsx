import { useState } from "react";
import { useCart } from "../context/CartContext";
import CartItem from "../components/cart/CartItem";

const Cart = () => {

  // Obtenemos los datos y funciones del contexto.
  const {
    cart,
    removeFromCart,
    updateQuantity,
    getCartTotal,
    buyCart
  } = useCart();

  // Mensaje de confirmación de compra.
  const [message, setMessage] = useState("");

  // Formatear importes.
  const formatPrice = (price) => {
    return new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0
    }).format(price);
  };

  // Ejecutar la compra simulada.
  const handleBuy = () => {
    const result = buyCart();
    setMessage(result.message);
  };

  return (
    <section className="cart-container">

      <h1>Mi carrito</h1>

      {/* Mensaje de compra */}
      {message && (
        <p role="status" className="cart-message">
          {message}
        </p>
      )}

      {/* Verificamos si hay productos */}
      {cart.length === 0 ? (

        <p className="cart-empty">
          Tu carrito está vacío.
        </p>

      ) : (

        <>

          {/* Listado de productos */}
          <div className="cart-list">

            {cart.map((item) => (
              <CartItem
                key={item.id}
                item={item}
                onRemove={removeFromCart}
                onUpdateQuantity={updateQuantity}
              />
            ))}

          </div>

          {/* Resumen de compra */}
          <div className="cart-summary">

            <h2>
              Total: {formatPrice(getCartTotal())}
            </h2>

            <button
              type="button"
              className="cart-buy-button"
              onClick={handleBuy}
            >
              Comprar
            </button>

          </div>

        </>

      )}

    </section>
  );
};

export default Cart;