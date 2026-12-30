import { Link } from 'react-router-dom';
import ProductCard from '../../components/product/ProductCard.jsx';
import Reveal from '../../components/ui/Reveal.jsx';
import { products } from '../../../data/products.js';
export default function Bestsellers() {
  return (
    <section id="shop" className="block">
      <div className="head">
        <div>
          <small>SHOP BY</small>
          <h2>Bestsellers</h2>
        </div>
        <Link className="dark-btn" to="/#products">
          Explore all
        </Link>
      </div>
      <div className="grid">
        {products.slice(0, 4).map((p, i) => (
          <Reveal key={p.id} delay={i * 90}>
            <ProductCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
