import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext.jsx';
import { useInvoices, markPaid, owed, status } from '../../data/invoices.js';
import { tk } from '../../data/products.js';
export default function Dues() {
  const { user } = useStore();
  const [all, load] = useInvoices();
  const [filter, setFilter] = useState('All');
  if (!user) return <Navigate to="/login" />;
  const mine = user.admin ? all : all.filter((i) => i.email === user.email);
  const overdue = mine.filter((i) => status(i) === 'Overdue');
  const shown = mine.filter((i) => filter === 'All' || status(i) === filter);
  const reminder = (i) =>
    `mailto:${i.email}?subject=${encodeURIComponent('Payment reminder ' + i.id)}&body=${encodeURIComponent(
      `Dear ${i.name}, ${tk(i.total)} for ${i.items} was due on ${i.due}. Please pay soon. ZHR Acoustix`,
    )}`;
  return (
    <main className="page block dues">
      <h1>{user.admin ? 'Invoices and late payments' : 'My dues'}</h1>
      <div className="info">
        <div>
          <small>Total owed</small>
          <h3>{tk(owed(mine))}</h3>
        </div>
        <div>
          <small>Overdue amount</small>
          <h3 className="late">{tk(owed(overdue))}</h3>
        </div>
        <div>
          <small>Overdue invoices</small>
          <h3>{overdue.length}</h3>
        </div>
      </div>
      <div className="pay">
        {['All', 'Overdue', 'Due', 'Paid'].map((f) => (
          <button key={f} className={f === filter ? 'on' : ''} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      {!shown.length && (
        <p>
          No invoices here. <Link to="/#products">Go to the shop</Link>
        </p>
      )}
      {shown.map((i) => (
        <div className="line invoice" key={i.id}>
          <span>
            <b>{i.name}</b> · {i.phone}
            <br />
            <small>
              {i.id} · {i.items}
            </small>
          </span>
          <span>
            {tk(i.total)}
            <br />
            <small>Due {i.due}</small>
          </span>
          <span className={status(i) === 'Overdue' ? 'late' : ''}>{status(i)}</span>
          {user.admin && !i.paid && (
            <span>
              <a className="line-btn" href={reminder(i)}>
                Remind
              </a>{' '}
              <button className="line-btn" onClick={() => markPaid(i.id).then(load)}>
                Mark paid
              </button>
            </span>
          )}
        </div>
      ))}
    </main>
  );
}
