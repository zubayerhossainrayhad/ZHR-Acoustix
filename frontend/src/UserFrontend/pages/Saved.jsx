import ProductCard from '../components/product/ProductCard.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { products } from '../../data/products.js';
export default function Saved() {
  const { saved } = useStore();
  return (
    <main className="page block">
      <h2>Saved items</h2>
      {!saved.length && <p>Tap ♡ on a product to save it here.</p>}
      <div className="grid">
        {products
          .filter((p) => saved.includes(p.id))
          .map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
      </div>
    </main>
  );
}
