import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "grocerhub-cart";

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = (product, quantity = 1) => {
    setItems(current => {
      const found = current.find(item => item.productId === product.id);
      if (found) {
        return current.map(item =>
          item.productId === product.id
            ? { ...item, qty: item.qty + quantity }
            : item
        );
      }
      return [...current, { productId: product.id, qty: quantity }];
    });
  };

  const updateQuantity = (productId, qty) => {
    setItems(current =>
      current.map(item =>
        item.productId === productId
          ? { ...item, qty: Math.max(1, qty) }
          : item
      )
    );
  };

  const removeFromCart = productId => {
    setItems(current => current.filter(item => item.productId !== productId));
  };

  const clearCart = () => setItems([]);

  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);

  const value = useMemo(
    () => ({ items, itemCount, addToCart, updateQuantity, removeFromCart, clearCart }),
    [items, itemCount]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}