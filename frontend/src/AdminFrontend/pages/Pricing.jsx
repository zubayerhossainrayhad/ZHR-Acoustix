import PageHead from '../components/PageHead.jsx';
import Donut from '../components/Donut.jsx';
import Bars from '../components/Bars.jsx';
import { tk } from '../../data/products.js';
import { useLocal } from '../data/store.js';

const fields = [
  ['cost', 'Import cost per unit (Tk)'],
  ['extra', 'Delivery and packing per unit (Tk)'],
  ['fixed', 'Monthly fixed cost (Tk)'],
  ['margin', 'Profit margin on price (%)'],
  ['sales', 'Expected units sold per month'],
];

export default function Pricing() {
  const [v, setV] = useLocal('zhr-pricing', {
    cost: 9000,
    extra: 500,
    fixed: 40000,
    margin: 24,
    sales: 30,
  });
  const unit = Number(v.cost) + Number(v.extra);
  const valid = v.margin > 0 && v.margin < 100 && unit > 0;
  const price = valid ? Math.ceil(unit / (1 - v.margin / 100) - 1e-9) : 0;
  const even = valid ? Math.ceil(v.fixed / (price - unit) - 1e-9) : 0;
  const profit = valid ? (price - unit) * v.sales - v.fixed : 0;
  const steps = valid ? [0.5, 0.75, 1, 1.5, 2].map((x) => Math.round(even * x)) : [];

  return (
    <>
      <PageHead
        title="Pricing"
        label="Selling price"
        value={valid ? tk(price) : '—'}
        meters={[
          ['Margin', Number(v.margin) || 0],
          ['Break-even reached', even ? Math.round((v.sales / even) * 100) : 0],
        ]}
      />
      <div className="af-three">
        <div className="af-box af-stack">
          <h3>Your costs</h3>
          {fields.map(([key, label]) => (
            <label key={key}>
              {label}
              <input
                type="number"
                min="0"
                value={v[key]}
                onChange={(e) => setV({ ...v, [key]: e.target.value })}
              />
            </label>
          ))}
          {!valid && <p className="af-bad">Enter a cost above 0 and a margin between 1 and 99.</p>}
        </div>
        <Donut
          title="Inside one price"
          parts={[
            ['Import', valid ? Number(v.cost) : 0],
            ['Delivery', valid ? Number(v.extra) : 0],
            ['Profit', valid ? price - unit : 0],
          ]}
        />
        <Bars
          title="Profit or loss by units sold"
          items={steps.map((n) => {
            const result = (price - unit) * n - v.fixed;
            return {
              label: n + ' units',
              value: result,
              text: (result < 0 ? '−' : '+') + Math.round(Math.abs(result) / 1000) + 'k',
            };
          })}
        />
      </div>
      <div className="af-three">
        <div className="af-box">
          <small>Break-even units</small>
          <b className="af-big">{even}</b>
        </div>
        <div className="af-box">
          <small>Break-even sales</small>
          <b className="af-big">{tk(even * price)}</b>
        </div>
        <div className="af-box">
          <small>{profit < 0 ? 'Monthly loss' : 'Monthly profit'}</small>
          <b className={'af-big ' + (profit < 0 ? 'af-bad' : '')}>{tk(Math.abs(profit))}</b>
        </div>
      </div>
    </>
  );
}
