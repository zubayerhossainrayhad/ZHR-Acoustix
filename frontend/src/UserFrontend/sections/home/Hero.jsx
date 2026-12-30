import { Link } from 'react-router-dom';
import { heroImage, products, tk } from '../../../data/products.js';
import { useStore } from '../../context/StoreContext.jsx';
export default function Hero() {
  const { add } = useStore();
  const p = products[0];
  return (
    <header className="hero">
      <img src={heroImage} alt="Woman listening with blue and white headphones" />
      <div className="hero-text">
        <small>NEW SEASON</small>
        <h1>
          Feel every
          <br />
          beat.
        </h1>
        <p>Headphones for study, travel and everything between.</p>
        <Link className="dark-btn" to="/#products">
          Shop now
        </Link>
      </div>
      <div className="glass">
        <img src={p.image} alt="" />
        <div>
          <h4>{p.name}</h4>
          <p>{tk(p.price)}</p>
        </div>
        <button className="light-btn" onClick={() => add(p)}>
          Add
        </button>
      </div>
    </header>
  );
}
