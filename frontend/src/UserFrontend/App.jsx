import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx';
import CartDrawer from './components/layout/CartDrawer.jsx';
import Footer from './components/layout/Footer.jsx';
import { StoreProvider } from './context/StoreContext.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Product from './pages/Product.jsx';
import Checkout from './pages/Checkout.jsx';
import Saved from './pages/Saved.jsx';
import Dues from './pages/Dues.jsx';
import Login from './pages/Login.jsx';
export default function App() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const el = hash && document.querySelector(hash);
    el ? el.scrollIntoView() : window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return (
    <StoreProvider>
      <Navbar />
      <CartDrawer />
      <div className="route" key={pathname}>
        <Routes>
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/dues" element={<Dues />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </div>
      <Footer />
    </StoreProvider>
  );
}
