import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  const addToCart = (product, quantity) => {
    const priceNum = parseInt(product.price.replace(/[^0-9]/g, ""));
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity, total: (item.quantity + quantity) * priceNum }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity, total: quantity * priceNum }]);
    }
  };

  const updateQuantity = (id, newQty) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: newQty, total: newQty * parseInt(item.price.replace(/[^0-9]/g, "")) }
          : item
      )
    );
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
