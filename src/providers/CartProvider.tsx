import type React from "react";
import { createContext, useContext, useEffect, useState } from "react";
import type { CartItem, Products } from "../types";

type ContextType = {
  cart: CartItem[];
  addToCart: (products: Products) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  removeItem: (id: string) => void;
  calculateTotalPrice: () => number;
};

const CartContext = createContext<ContextType | undefined>(undefined);

const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>(
    localStorage.getItem("basket")
      ? JSON.parse(localStorage.getItem("basket")!)
      : []
  );

  useEffect(() => {
    localStorage.setItem("basket", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (products: Products) => {
    const exist = cart.find((c) => c.id === products.id);

    if (exist) {
      setCart(
        cart.map((item) =>
          item.id === products.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...products, quantity: 1 }]);
    }
  };

  const increaseQuantity = (id: string) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id: string) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const calculateTotalPrice = () => {
    return cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        calculateTotalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;

export const useCartContex = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("Context error");

  
  return context;
};