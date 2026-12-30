import PageHead from '../components/PageHead.jsx';
import Donut from '../components/Donut.jsx';
import Bars from '../components/Bars.jsx';
import { useRemote } from '../data/store.js';
import { products } from '../../data/products.js';

export default function Inventory() {
  const [list, setList] = useRemote('stock');
  const change = (id, patch) => setList(list.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  const low = list.filter((p) => p.stock <= p.level);
  const lowPercent = Math.round((low.length / (list.length || 1)) * 100);
  const sorted = [...list].sort((a, b) => a.stock - b.stock);

  return (
    <>
      <PageHead
        title="Inventory"
        label="Units in stock"
        value={list.reduce((s, p) => s + p.stock, 0)}
        meters={[
          ['Healthy', 100 - lowPercent],
          ['Need reorder', lowPercent],
        ]}
      />
      <div className="af-three">
        <div className="af-box">
          <h3>Reorder now</h3>
          <div className="af-list">
            {low.map((p) => (
              <div key={p.id}>
                <span className="af-dot">!</span>
                <p>
                  {p.name}
                  <small>{p.stock} left</small>
                </p>
                <button className="af-chip" onClick={() => change(p.id, { stock: p.stock + 10 })}>
                  +10
                </button>
              </div>
            ))}
            {!low.length && <p>Stock is healthy.</p>}
          </div>
        </div>
        <Donut
          title="Stock health"
          parts={[
            ['Reorder', low.length],
            ['Healthy', list.length - low.length],
          ]}
        />
        <Bars
          title="Lowest stock"
          items={sorted
            .slice(0, 6)
            .map((p) => ({ label: p.name.replace('Sonora ', ''), value: p.stock, text: p.stock }))}
        />
      </div>
      <div className="af-products">
        {list.map((p) => (
          <div className="af-box" key={p.id}>
            <img src={products.find((x) => x.id === p.id)?.image} alt="" loading="lazy" />
            <span className={'af-tag ' + (p.stock <= p.level ? 'Overdue' : 'Paid')}>
              {p.stock <= p.level ? 'Reorder' : 'OK'}
            </span>
            <h3>{p.name}</h3>
            <div className="af-meter">
              <span>
                In stock<em>{p.stock}</em>
              </span>
              <i>
                <u style={{ width: Math.min(100, p.stock * 5) + '%' }} />
              </i>
            </div>
            <label className="af-level">
              Reorder at
              <input
                type="number"
                min="0"
                value={p.level}
                onChange={(e) => change(p.id, { level: Number(e.target.value) })}
              />
            </label>
            <button
              className="af-chip"
              onClick={() => change(p.id, { stock: Math.max(0, p.stock - 1) })}
            >
              Sold 1
            </button>
            <button className="af-chip" onClick={() => change(p.id, { stock: p.stock + 10 })}>
              Restock +10
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
