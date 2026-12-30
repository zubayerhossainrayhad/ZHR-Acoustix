import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ProductCard from '../components/product/ProductCard.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { products, tk } from '../../data/products.js';
export default function Product() {
  const p = products.find((x) => x.id === Number(useParams().id));
  const [qty, setQty] = useState(1);
  const { add, saved, toggleSave } = useStore();
  const go = useNavigate();
  if (!p)
    return (
      <main className="page block center">
        <h2>Product not found.</h2>
      </main>
    );
  return (
    <main className="page">
      <section className="detail block">
        <div className="zoom">
          <img src={p.image} alt={p.name} />
        </div>
        <div>
          <small>{p.collection}</small>
          <h1>{p.name}</h1>
          <h2>{tk(p.price)}</h2>
          <p>
            A {p.tag.toLowerCase()} headphone for daily listening, with soft cushions and an
            adjustable band.
          </p>
          <ul>
            <li>Over-ear design</li>
            <li>1 year warranty (demo)</li>
            <li>Delivery in 2 to 5 days (demo)</li>
          </ul>
          <div className="qty">
            <button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <b>{qty}</b>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>
          <div className="buttons">
            <button className="dark-btn" onClick={() => go(`/checkout?buy=${p.id}&qty=${qty}`)}>
              Buy now
            </button>
            <button className="line-btn" onClick={() => add(p, qty)}>
              Add to cart
            </button>
            <button className="line-btn" onClick={() => toggleSave(p.id)}>
              {saved.includes(p.id) ? '♥ Saved' : '♡ Save'}
            </button>
          </div>
          <p>
            <small>Pay with: Cash on delivery · bKash · Nagad · Card · Pay later</small>
          </p>
        </div>
      </section>
      <section className="block">
        <h2>You may also like</h2>
        <div className="grid">
          {products
            .filter((x) => x.collection === p.collection && x.id !== p.id)
            .slice(0, 4)
            .map((x) => (
              <ProductCard key={x.id} p={x} />
            ))}
        </div>
      </section>
    </main>
  );
}
