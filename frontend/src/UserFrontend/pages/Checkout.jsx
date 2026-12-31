import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { api } from '../../data/api.js';
import { products, tk } from '../../data/products.js';

const methods = ['Pay later', 'Cash on delivery'];
const upcoming = ['bKash', 'Nagad', 'Card'];

export default function Checkout() {
  const [params] = useSearchParams();
  const { items, clear, user } = useStore();
  const [method, setMethod] = useState('Pay later');
  const [days, setDays] = useState(7);
  const [invoice, setInvoice] = useState(null);
  const [error, setError] = useState('');
  const buy = products.find((p) => p.id === Number(params.get('buy')));
  const list = buy ? [{ ...buy, qty: Number(params.get('qty')) || 1 }] : items;

  const submit = async (e) => {
    e.preventDefault();
    const { name, phone } = Object.fromEntries(new FormData(e.target));
    try {
      const order = { items: list.map(({ id, qty }) => ({ id, qty })), name, phone, method, days };
      setInvoice(await api('/orders', 'POST', order));
      if (!buy) clear();
    } catch (err) {
      setError(err.message);
    }
  };

  if (invoice || !list.length)
    return (
      <main className="page block center">
        <h1>{invoice ? 'Order placed!' : 'Your cart is empty.'}</h1>
        {invoice && (
          <p>
            {invoice.id}: {tk(invoice.total)} due on {invoice.due}.{' '}
            <Link to="/dues">See my dues</Link>
          </p>
        )}
        <Link className="dark-btn" to="/#products">
          Keep shopping
        </Link>
      </main>
    );

  return (
    <main className="page block checkout">
      <form onSubmit={submit}>
        <h2>Checkout</h2>
        <label>
          Full name
          <input name="name" required />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" required />
        </label>
        <label>
          Address
          <textarea rows="3" required />
        </label>

        <h3>Payment method</h3>
        <div className="pay">
          {methods.map((m) => (
            <button
              type="button"
              key={m}
              className={m === method ? 'on' : ''}
              onClick={() => setMethod(m)}
            >
              {m}
            </button>
          ))}
          {upcoming.map((m) => (
            <button type="button" key={m} className="line-btn" disabled>
              {m} · Coming soon
            </button>
          ))}
        </div>
        <p>
          <small>Online payment is not yet available on this site.</small>
        </p>

        {method === 'Pay later' && (
          <label>
            Pay within
            <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
              {[7, 15, 30].map((d) => (
                <option key={d} value={d}>
                  {d} days
                </option>
              ))}
            </select>
          </label>
        )}
        {!user && (
          <p>
            <Link to="/login">Log in</Link> to place an order.
          </p>
        )}
        {error && <p className="late">{error}</p>}
        <button className="dark-btn" disabled={!user}>
          Place order
        </button>
      </form>

      <aside className="summary">
        <h3>Summary</h3>
        {list.map((p) => (
          <div className="line" key={p.id}>
            <span>
              {p.name} × {p.qty}
            </span>
            <span>{tk(p.price * p.qty)}</span>
          </div>
        ))}
        <h2>{tk(list.reduce((s, p) => s + p.price * p.qty, 0))}</h2>
      </aside>
    </main>
  );
}