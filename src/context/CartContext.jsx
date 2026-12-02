import { createContext, useContext, useEffect, useState } from "react";

// 1. Creamos el contexto.
const CartContext = createContext(null);

// 2. Creamos el Provider.
export const CartProvider = ({ children }) => {
  // Estado global del carrito.
  const [cart, setCart] = useState(() => {
    // Recuperamos el carrito almacenado.
    const savedCart = localStorage.getItem("techstore-cart");

    // Si no existe información guardada, comenzamos con un arreglo vacío.
    if (!savedCart) {
      return [];
    }

    try {
      // Convertimos el texto JSON en un arreglo.
      const parsedCart = JSON.parse(savedCart);

      // Comprobamos que realmente sea un arreglo.
      return Array.isArray(parsedCart) ? parsedCart : [];
    } catch (error) {
      // Si el contenido está dañado, comenzamos con un carrito vacío.
      console.error("Error al recuperar el carrito:", error);

      return [];
    }
  });

  useEffect(() => {
    // Convertimos el carrito a texto JSON.
    const cartJSON = JSON.stringify(cart);

    // Guardamos el carrito en localStorage.
    localStorage.setItem("techstore-cart", cartJSON);
  }, [cart]);

  // 3. Agregar un producto al carrito.
  const addToCart = (product, quantity) => {
    // Buscamos si el producto ya existe en el carrito.
    const existingProduct = cart.find((item) => item.id === product.id);

    // Calculamos la cantidad final.
    const newQuantity = existingProduct
      ? existingProduct.quantity + quantity
      : quantity;

    // Validamos que no supere el stock disponible.
    if (newQuantity > product.stock) {
      return {
        success: false,
        message: "No hay suficiente stock disponible.",
      };
    }

    // Si el producto ya existe, actualizamos su cantidad.
    if (existingProduct) {
      setCart((previousCart) =>
        previousCart.map((item) =>
          item.id === product.id ? { ...item, quantity: newQuantity } : item,
        ),
      );
    } else {
      // Si no existe, lo agregamos al carrito.
      setCart((previousCart) => [
        ...previousCart,
        {
          ...product,
          quantity,
        },
      ]);
    }

    return {
      success: true,
      message: "Producto agregado al carrito.",
    };
  };

  // 4. Eliminar un producto completamente.
  const removeFromCart = (productId) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== productId),
    );
  };

  // 5. Vaciar todo el carrito.
  const clearCart = () => {
    setCart([]);
  };

  // 6. Calcular la cantidad total de unidades.
  const getCartQuantity = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  // 7. Calcular el importe total del carrito.
  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const updateQuantity = (productId, newQuantity) => {
    // Buscar el producto en el carrito.
    const product = cart.find((item) => item.id === productId);

    // Si no existe, no podemos actualizarlo.
    if (!product) {
      return {
        success: false,
        message: "Producto no encontrado en el carrito.",
      };
    }

    // Validar que la cantidad sea un número válido.
    if (!Number.isInteger(newQuantity) || newQuantity < 1) {
      return {
        success: false,
        message: "La cantidad debe ser como mínimo 1.",
      };
    }

    // Validar el stock.
    if (newQuantity > product.stock) {
      return {
        success: false,
        message: "No hay suficiente stock disponible.",
      };
    }

    // Actualizar la cantidad del producto.
    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQuantity } : item,
      ),
    );

    return {
      success: true,
      message: "Cantidad actualizada correctamente.",
    };
  };

  // 6. Simular la compra.
  const buyCart = () => {
    // No permitir compras con el carrito vacío.
    if (cart.length === 0) {
      return {
        success: false,
        message: "El carrito está vacío.",
      };
    }

    // Calculamos el total antes de vaciar el carrito.
    const total = getCartTotal();

    // Vaciamos el carrito.
    clearCart();

    return {
      success: true,
      message: `¡Compra realizada correctamente! Total: ${new Intl.NumberFormat(
        "es-AR",
        {
          style: "currency",
          currency: "ARS",
          maximumFractionDigits: 0,
        },
      ).format(total)}`,
    };
  };

  // 8. Compartimos el estado y las funciones.
  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        buyCart, 
        clearCart,
        getCartQuantity,
        getCartTotal,
        updateQuantity
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

// 9. Hook personalizado para consumir el contexto.
export const useCart = () => {
  return useContext(CartContext);
};
