import { createContext, useContext, useEffect, useState } from 'react';
import { products } from '../../data/products.js';
const Ctx = createContext();
export const useStore = () => useContext(Ctx);
const load = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};
function useSaved(key, start) {
  const [value, set] = useState(() => load(key, start));
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);
  return [value, set];
}
export function StoreProvider({ children }) {
  const [cart, setCart] = useSaved('cart', []);
  const [saved, setSaved] = useSaved('saved', []);
  const [user, setUser] = useSaved('user', null);
  const [open, setOpen] = useState(false);
  const add = (p, qty = 1) => {
    setCart((c) =>
      c.some((i) => i.id === p.id)
        ? c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + qty } : i))
        : [...c, { id: p.id, qty }],
    );
    setOpen(true);
  };
  const remove = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const toggleSave = (id) =>
    setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const items = cart.map((i) => ({ ...products.find((p) => p.id === i.id), qty: i.qty }));
  return (
    <Ctx.Provider
      value={{
        items,
        add,
        remove,
        clear: () => setCart([]),
        saved,
        toggleSave,
        user,
        setUser,
        open,
        setOpen,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
