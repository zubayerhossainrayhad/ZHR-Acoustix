import { Link } from 'react-router-dom';
import { useInvoices, owed, status } from '../../data/invoices.js';
import { products, tk } from '../../data/products.js';
import { today, useRemote } from '../data/store.js';
import { analyse } from '../data/complaints.js';

const sum = (list) => list.reduce((s, i) => s + i.total, 0);
const percent = (part, whole) => (whole ? Math.round((part / whole) * 100) : 0);

export default function Dashboard() {
  const [invoices] = useInvoices();
  const [stockList] = useRemote('stock');
  const [leadList] = useRemote('leads');
  const [messageList] = useRemote('messages');
  const stock = stockList;
  const allLeads = leadList.filter((l) => !l.closed);
  const overdue = invoices.filter((i) => status(i) === 'Overdue');
  const low = stock.filter((p) => p.stock <= p.level);
  const leads = allLeads.filter((l) => l.date <= today());
  const complaints = messageList.filter((m) => !m.done && analyse(m).type);

  const total = sum(invoices);
  const paid = percent(sum(invoices.filter((i) => i.paid)), total);
  const late = percent(sum(overdue), total);
  const waiting = total ? 100 - paid - late : 0;

  const cards = [
    ['invoices', 'Overdue money', tk(owed(overdue)), late],
    ['inventory', 'Reorder items', low.length, percent(low.length, stock.length)],
    ['leads', 'Follow-ups due', leads.length, percent(leads.length, allLeads.length)],
    ['complaints', 'Open complaints', complaints.length, complaints.length ? 100 : 0],
  ];
  const bars = [...stock].sort((a, b) => a.stock - b.stock).slice(0, 6);
  const tallest = Math.max(1, ...bars.map((p) => p.stock));
  const bubbles = stock
    .map((p) => ({
      name: p.name,
      value: p.stock * (products.find((x) => x.id === p.id)?.price || 0),
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);
  const upcoming = [
    ...invoices
      .filter((i) => !i.paid)
      .map((i) => ({ key: i.id, title: i.name, date: i.due, value: tk(i.total) })),
    ...allLeads.map((l) => ({ key: l.id, title: l.name, date: l.date, value: 'Call' })),
  ].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <header className="af-head">
        <h1>
          Analytics
          <br />
          of your shop
        </h1>
        <div>
          <small>Money to collect</small>
          <b>{tk(owed(invoices))}</b>
        </div>
        {[
          ['Collected', paid],
          ['Overdue', late],
        ].map(([label, value]) => (
          <div className="af-meter" key={label}>
            <span>
              {label}
              <em>{value}%</em>
            </span>
            <i>
              <u style={{ width: value + '%' }} />
            </i>
          </div>
        ))}
      </header>

      <section className="af-bento">
        <div className="af-side">
          {cards.map(([to, label, value, ring]) => (
            <Link className="af-box af-mini" to={'/admin/' + to} key={to}>
              <span className="af-ring" style={{ '--p': ring + '%' }} />
              <div>
                <small>{label}</small>
                <b>{value}</b>
              </div>
              <span className="af-arrow">→</span>
            </Link>
          ))}
        </div>

        <div className="af-box af-light af-pie-box">
          <h3>Payments</h3>
          <div
            className="af-pie"
            style={{ '--a': paid + '%', '--b': paid + waiting + '%', '--c': total ? '100%' : '0%' }}
          />
          <p className="af-legend">
            <span>Paid {paid}%</span>
            <span>Due {waiting}%</span>
            <span>Overdue {late}%</span>
          </p>
        </div>

        <div className="af-box af-accent">
          <h3>Lowest stock</h3>
          <div className="af-bars">
            {bars.map((p, i) => (
              <div key={p.id}>
                <strong>{p.stock}</strong>
                <i
                  style={{ height: 24 + (p.stock / tallest) * 140, animationDelay: i * 80 + 'ms' }}
                />
                <small>{p.name.replace('Sonora ', '')}</small>
              </div>
            ))}
          </div>
        </div>

        <div className="af-box">
          <h3>Upcoming</h3>
          <div className="af-list">
            {upcoming.map((u) => (
              <div key={u.key}>
                <span className="af-dot">{u.title[0]}</span>
                <p>
                  {u.title}
                  <small>{u.date}</small>
                </p>
                <b>{u.value}</b>
              </div>
            ))}
            {!upcoming.length && <p>Nothing is waiting.</p>}
          </div>
        </div>

        <div className="af-box">
          <h3>Top stock value</h3>
          <div className="af-bubbles">
            {bubbles.map((b, i) => (
              <div
                key={b.name}
                style={{ '--s': 140 - i * 12 + 'px', animationDelay: i * 90 + 'ms' }}
              >
                <b>{Math.round(b.value / 1000)}k</b>
                <small>{b.name.replace('Sonora ', '')}</small>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
