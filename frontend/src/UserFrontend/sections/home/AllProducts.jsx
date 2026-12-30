import { useNavigate, useSearchParams } from 'react-router-dom';
import ProductCard from '../../components/product/ProductCard.jsx';
import { products, collections } from '../../../data/products.js';
export default function AllProducts() {
  const [params] = useSearchParams(),
    go = useNavigate();
  const active = params.get('c') || 'All';
  const shown = products.filter((p) => active === 'All' || p.collection === active);
  return (
    <section id="products" className="block">
      <div className="center">
        <small>THE FULL RANGE</small>
        <h2>All headphones</h2>
      </div>
      <div className="chips">
        {['All', ...collections].map((c) => (
          <button
            key={c}
            className={c === active ? 'on' : ''}
            onClick={() =>
              go(c === 'All' ? '/#products' : `/?c=${encodeURIComponent(c)}#products`, {
                replace: true,
              })
            }
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid" key={active}>
        {shown.map((p, i) => (
          <div className="pop" key={p.id} style={{ animationDelay: i * 40 + 'ms' }}>
            <ProductCard p={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
