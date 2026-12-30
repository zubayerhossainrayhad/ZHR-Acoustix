import { Route, Routes, useLocation } from 'react-router-dom';
import TopNav from './components/TopNav.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Invoices from './pages/Invoices.jsx';
import Inventory from './pages/Inventory.jsx';
import Pricing from './pages/Pricing.jsx';
import Leads from './pages/Leads.jsx';
import Complaints from './pages/Complaints.jsx';
export default function AdminApp() {
  const { pathname } = useLocation();
  return (
    <div className="af">
      <TopNav />
      <main className="af-main" key={pathname}>
        <Routes>
          <Route path="/admin" element={<Dashboard />} />
          <Route path="/admin/invoices" element={<Invoices />} />
          <Route path="/admin/inventory" element={<Inventory />} />
          <Route path="/admin/pricing" element={<Pricing />} />
          <Route path="/admin/leads" element={<Leads />} />
          <Route path="/admin/complaints" element={<Complaints />} />
        </Routes>
      </main>
    </div>
  );
}
