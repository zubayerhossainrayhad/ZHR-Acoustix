import { Link } from 'react-router-dom';
import Reveal from '../../components/ui/Reveal.jsx';
import { products, collections } from '../../../data/products.js';
export default function Collections() {
  return (
    <section id="collection" className="block soft center">
      <small>SHOP BY COLLECTION</small>
      <h2>Find Your Perfect Sound.</h2>
      <div className="grid">
        {collections.map((c, i) => (
          <Reveal key={c} delay={i * 90}>
            <Link className="tile" to={`/?c=${encodeURIComponent(c)}#products`}>
              <img
                src={products.filter((p) => p.collection === c)[1].image}
                alt={c}
                loading="lazy"
              />
              <span>
                {c}
                <b>+</b>
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
