import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext.jsx';
import { tk } from '../../../data/products.js';
export default function CartDrawer() {
  const { items, remove, open, setOpen } = useStore();
  if (!open) return null;
  return (
    <>
      <div className="overlay" onClick={() => setOpen(false)} />
      <aside className="drawer">
        <button onClick={() => setOpen(false)}>Close ✕</button>
        <h2>Your cart</h2>
        {!items.length && <p>Your cart is empty.</p>}
        {items.map((p) => (
          <div className="line" key={p.id}>
            <span>
              {p.name} × {p.qty}
            </span>
            <span>{tk(p.price * p.qty)}</span>
            <button onClick={() => remove(p.id)}>Remove</button>
          </div>
        ))}
        <h3>Total: {tk(items.reduce((s, p) => s + p.price * p.qty, 0))}</h3>
        {items.length > 0 && (
          <Link className="dark-btn" to="/checkout" onClick={() => setOpen(false)}>
            Checkout
          </Link>
        )}
      </aside>
    </>
  );
}
