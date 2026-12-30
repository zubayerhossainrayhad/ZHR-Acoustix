import { useLocation } from 'react-router-dom';
import AdminRoot from '../AdminFrontend/Root.jsx';
import Login from './pages/Login.jsx';

// /login uses the buyer design. Every other address works as before.
export default function Root() {
  const { pathname } = useLocation();
  return pathname === '/login' ? <Login /> : <AdminRoot />;
}
