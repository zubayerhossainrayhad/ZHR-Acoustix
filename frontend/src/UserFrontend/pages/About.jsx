import { Link } from 'react-router-dom';
import Reveal from '../components/ui/Reveal.jsx';
import { products, collections } from '../../data/products.js';
const values = [
  ['01', 'Clear sound', 'Balanced audio, so vocals and bass both come through.'],
  ['02', 'All-day comfort', 'Soft cushions and light frames.'],
  ['03', 'Honest price', 'A model for every budget.'],
];
export default function About() {
  return (
    <main className="page">
      <section className="about-title center">
        <small>ABOUT ZHR Acoustix</small>
        <h1>
          We make quiet moments
          <br />
          sound louder.
        </h1>
      </section>
      <Reveal className="split block">
        <img
          className="portrait"
          src="/images/about.jpg"
          alt="Woman enjoying music with white headphones"
        />
        <div>
          <h2>Our story</h2>
          <p>
            ZHR Acoustix imports Sonora headphones and brings them to people who study, work and
            travel with music.
          </p>
          <p>
            We select the models ourselves, keep the choice simple and the prices clear. Customers
            with an account can also buy now and pay later.
          </p>
          <div className="stats">
            <div>
              <b>{products.length}</b>models
            </div>
            <div>
              <b>{collections.length}</b>collections
            </div>
            <div>
              <b>Free</b>delivery
            </div>
          </div>
          <Link className="dark-btn" to="/#products">
            See the range
          </Link>
        </div>
      </Reveal>
      <section className="block soft">
        <h2 className="center">What we care about</h2>
        <div className="grid three">
          {values.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 120}>
              <div className="value">
                <b>{n}</b>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <Reveal className="cta center">
        <h2>Find your sound.</h2>
        <Link className="light-btn" to="/contact">
          Ask us anything
        </Link>
      </Reveal>
    </main>
  );
}
