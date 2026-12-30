import { Link, NavLink, useNavigate } from 'react-router-dom';
import { logout } from '../auth/session.js';

const links = [
  ['', 'Dashboard'],
  ['invoices', 'Cash flow'],
  ['inventory', 'Inventory'],
  ['pricing', 'Pricing'],
  ['leads', 'Leads'],
  ['complaints', 'Complaints'],
];

export default function TopNav() {
  const go = useNavigate();
  return (
    <div className="af-top">
      <div className="af-logo">Z</div>
      <div className="af-pills">
        {links.map(([to, label]) => (
          <NavLink key={label} to={'/admin/' + to} end>
            {label}
          </NavLink>
        ))}
      </div>
      <div className="af-user">
        <Link to="/">View store</Link>
        <button
          onClick={() => {
            logout();
            go('/login');
          }}
        >
          Log out
        </button>
      </div>
    </div>
  );
}
