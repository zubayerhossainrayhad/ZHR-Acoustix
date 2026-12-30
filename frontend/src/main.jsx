import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import Root from './UserFrontend/Root.jsx';
import './UserFrontend/styles/base.css';
import './UserFrontend/styles/home.css';
import './UserFrontend/styles/pages.css';
import './UserFrontend/styles/responsive.css';
import './UserFrontend/styles/login.css';
import './UserFrontend/styles/mobile-fixes.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Root />
  </BrowserRouter>,
);
