import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext.jsx';
import { tk } from '../../../data/products.js';
export default function ProductCard({ p }) {
  const { add, saved, toggleSave } = useStore();
  return (
    <article className="card">
      <button className="heart" aria-label="Save" onClick={() => toggleSave(p.id)}>
        {saved.includes(p.id) ? '♥' : '♡'}
      </button>
      <Link to={'/product/' + p.id}>
        <h3>{p.name}</h3>
        <small>{p.tag}</small>
        <img src={p.image} alt={p.name} loading="lazy" />
      </Link>
      <button className="price" onClick={() => add(p)}>
        <span>Add +</span>
        <b>{tk(p.price)}</b>
      </button>
    </article>
  );
}
