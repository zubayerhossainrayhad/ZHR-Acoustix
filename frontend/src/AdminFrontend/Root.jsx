import { Link, Navigate, useLocation } from 'react-router-dom';
import App from '../App.jsx';
import AdminApp from './AdminApp.jsx';
import Login from './auth/Login.jsx';
import { isAdmin } from './auth/session.js';
import './data/captureMessages.js';
import './styles/admin.css';
export default function Root() {
  const { pathname } = useLocation();
  if (pathname === '/login') return <Login />;
  if (pathname.startsWith('/admin'))
    return isAdmin() ? <AdminApp /> : <Navigate to="/login" replace />;
  return (
    <>
      <App />
      {isAdmin() && (
        <Link className="af-return" to="/admin">
          ← Admin panel
        </Link>
      )}
    </>
  );
}
