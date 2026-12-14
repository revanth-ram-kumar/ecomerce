import { createContext, useContext, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [items, setItems] = useState([]);
  const [pending, setPending] = useState(null); // item the guest tried to add

  const addItem = (product, qty) =>
    setItems((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found)
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { ...product, qty }];
    });

  const addToCart = (product, qty = 1) => {
    if (!isLoggedIn) {
      setPending({ product, qty });
      navigate("/login", {
        state: {
          from: location.pathname,
          message: "Please log in to add items to your cart.",
        },
      });
      return;
    }
    addItem(product, qty);
  };

  // After login/signup, add the item the user originally clicked
  useEffect(() => {
    if (isLoggedIn && pending) {
      addItem(pending.product, pending.qty);
      setPending(null);
    }
  }, [isLoggedIn, pending]);

  // Empty the cart when the user logs out
  useEffect(() => {
    if (!isLoggedIn) setItems([]);
  }, [isLoggedIn]);

  const updateQty = (id, qty) =>
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, qty) } : i))
    );

  const removeItem = (id) => setItems((prev) => prev.filter((i) => i.id !== id));

  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider
      value={{ items, addToCart, updateQty, removeItem, count, subtotal }}
    >
      {children}
    </CartContext.Provider>
  );
}