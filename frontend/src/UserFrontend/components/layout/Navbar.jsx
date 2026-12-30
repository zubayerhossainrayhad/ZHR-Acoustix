import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../../context/StoreContext.jsx';
export default function Navbar() {
  const [menu, setMenu] = useState(false);
  const { items, saved, user, setOpen } = useStore();
  return (
    <nav>
      <button className="menu-btn" aria-label="Menu" onClick={() => setMenu(!menu)}>
        ☰
      </button>
      <div className={menu ? 'links open' : 'links'} onClick={() => setMenu(false)}>
        <Link to="/#shop">Shop</Link>
        <Link to="/#collection">Collection</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>
      <Link to="/" className="logo">
        ZHR Acoustix
      </Link>
      <div className="actions">
        {user && <Link to="/dues">{user.admin ? 'Invoices' : 'My dues'}</Link>}
        <Link to="/saved">♡ {saved.length}</Link>
        <Link to="/login">{user ? user.name : 'Login'}</Link>
        <button onClick={() => setOpen(true)}>Cart ({items.reduce((s, p) => s + p.qty, 0)})</button>
      </div>
    </nav>
  );
}
