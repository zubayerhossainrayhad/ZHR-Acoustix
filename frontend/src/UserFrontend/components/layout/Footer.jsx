import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer>
      <h2>ZHR Acoustix</h2>
      <p>Sound made personal.</p>
      <div>
        <Link to="/#products">Shop</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
    </footer>
  );
}
