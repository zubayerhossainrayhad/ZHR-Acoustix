import { useState } from 'react';
import PageHead from '../components/PageHead.jsx';
import Donut from '../components/Donut.jsx';
import Bars from '../components/Bars.jsx';
import { createInvoice, useInvoices, markPaid, owed, status } from '../../data/invoices.js';
import { tk } from '../../data/products.js';

const sum = (list) => list.reduce((s, i) => s + i.total, 0);

export default function Invoices() {
  const [list, load] = useInvoices();
  const [filter, setFilter] = useState('All');
  const add = async (e) => {
    e.preventDefault();
    const form = e.target;
    const { days, total, ...data } = Object.fromEntries(new FormData(e.target));
    await createInvoice({ ...data, total: Number(total) }, Number(days));
    load();
    form.reset();
  };
  const by = (s) => list.filter((i) => status(i) === s);
  const percent = (s) => (list.length ? Math.round((sum(by(s)) / sum(list)) * 100) : 0);
  const shown = list.filter((i) => filter === 'All' || status(i) === filter);

  return (
    <>
      <PageHead
        title="Cash flow"
        label="Total owed"
        value={tk(owed(list))}
        meters={[
          ['Collected', percent('Paid')],
          ['Overdue', percent('Overdue')],
        ]}
      />
      <div className="af-three">
        <form className="af-box af-stack" onSubmit={add}>
          <h3>New invoice</h3>
          <input name="name" placeholder="Customer" required />
          <input name="phone" placeholder="Phone" required />
          <input name="email" type="email" placeholder="Email" required />
          <input name="items" placeholder="Items" required />
          <input name="total" type="number" min="1" placeholder="Amount (Tk)" required />
          <input name="days" type="number" min="0" placeholder="Due in days" required />
          <button className="af-btn">Add invoice</button>
        </form>
        <Donut title="Payments" parts={['Paid', 'Due', 'Overdue'].map((s) => [s, sum(by(s))])} />
        <Bars
          title="Biggest unpaid"
          items={list
            .filter((i) => !i.paid)
            .sort((a, b) => b.total - a.total)
            .slice(0, 6)
            .map((i) => ({
              label: i.name,
              value: i.total,
              text: Math.round(i.total / 1000) + 'k',
            }))}
        />
      </div>
      <div className="af-box af-scroll">
        <div className="af-filter">
          {['All', 'Overdue', 'Due', 'Paid'].map((f) => (
            <button key={f} className={f === filter ? 'on' : ''} onClick={() => setFilter(f)}>
              {f}
            </button>
          ))}
        </div>
        <table>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Items</th>
              <th>Amount</th>
              <th>Due</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((i) => (
              <tr key={i.id}>
                <td>
                  {i.name}
                  <small>{i.phone}</small>
                </td>
                <td>{i.items}</td>
                <td>{tk(i.total)}</td>
                <td>{i.due}</td>
                <td>
                  <span className={'af-tag ' + status(i)}>{status(i)}</span>
                </td>
                <td>
                  {!i.paid && (
                    <>
                      <a
                        className="af-chip"
                        href={`mailto:${i.email}?subject=Payment reminder&body=${encodeURIComponent(`Dear ${i.name}, ${tk(i.total)} is due on ${i.due}. ZHR Acoustix`)}`}
                      >
                        Remind
                      </a>
                      <button className="af-chip" onClick={() => markPaid(i.id).then(load)}>
                        Mark paid
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!shown.length && <p>No invoices here.</p>}
      </div>
    </>
  );
}
