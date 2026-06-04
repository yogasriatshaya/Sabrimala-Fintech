import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Mail, Phone, Facebook, Twitter, Youtube, Menu, 
  MapPin, Linkedin, X, Sun, Moon
} from 'lucide-react';

import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import InvestorRelations from './pages/InvestorRelations';
import Notices from './pages/Notices';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import FairPracticeCode from './pages/FairPracticeCode';
import ScheduleOfCharges from './pages/ScheduleOfCharges';
import PublicNoticeModal from './components/PublicNoticeModal';

// Stylized geometric orange logo
const LogoIcon = () => (
  <svg width="45" height="45" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
    {/* Left ribbon */}
    <path d="M20 30 L50 48 L50 85 L20 67 Z" fill="#EA580C" />
    {/* Right ribbon */}
    <path d="M50 15 L80 33 L80 70 L50 52 Z" fill="#FB923C" />
    {/* Top face */}
    <path d="M50 15 L80 33 L50 52 L20 30 Z" fill="#F97316" />
    {/* Fold line separator to create 3D shape */}
    <path d="M20 30 L50 48 L80 33" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

// Navigation Link with active state helper
function NavLink({ to, children, ...props }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} className={isActive ? 'active' : ''} {...props}>
      {children}
    </Link>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="app-container">
        <PublicNoticeModal />
        {/* Top Bar */}


        {/* Header Navigation */}
        <header className="header">
          <nav className="nav-container">
            <Link to="/" className="logo" onClick={() => setMobileMenuOpen(false)}>
              <LogoIcon />
              <div className="logo-text-wrapper">
                <div className="logo-text">Sabrimala Fintech</div>
                <div className="logo-subtext-container">
                  <div className="logo-subtext">Private Limited</div>
                  <div className="logo-line"></div>
                </div>
              </div>
            </Link>
            
            <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
              <NavLink to="/" onClick={() => setMobileMenuOpen(false)}>Home</NavLink>
              <NavLink to="/about" onClick={() => setMobileMenuOpen(false)}>About Us</NavLink>
              <NavLink to="/products" onClick={() => setMobileMenuOpen(false)}>Products</NavLink>
              <NavLink to="/investors" onClick={() => setMobileMenuOpen(false)}>Investor Relations</NavLink>
              <NavLink to="/notices" onClick={() => setMobileMenuOpen(false)}>Notice & Publications</NavLink>
              <NavLink to="/careers" onClick={() => setMobileMenuOpen(false)}>Career</NavLink>
              <NavLink to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</NavLink>
              
              {/* Theme Toggle Button */}
              <button 
                onClick={toggleTheme} 
                className="theme-toggle-btn"
                aria-label="Toggle Theme"
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-main)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '5px',
                  borderRadius: '50%',
                  transition: 'background 0.2s, color 0.2s',
                  marginLeft: '10px'
                }}
              >
                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
              </button>
            </div>
          </nav>
        </header>

        {/* Main Routes */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/investors" element={<InvestorRelations />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/fair-practice-code" element={<FairPracticeCode />} />
            <Route path="/schedule-of-charges" element={<ScheduleOfCharges />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="footer">
          <div className="container">
            <div className="footer-grid">
              <div className="footer-col">
                <div className="logo" style={{ marginBottom: '20px' }}>
                  <LogoIcon />
                  <div className="logo-text-wrapper">
                    <div className="logo-text" style={{ color: 'white' }}>Sabrimala Fintech</div>
                  </div>
                </div>
                <p style={{ color: 'white', marginBottom: '20px', fontSize: '0.9rem' }}>
                  Empowering micro and small enterprises through inclusive financial solutions. A trusted RBI-licensed NBFC.
                </p>
                <div className="social-icons">
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }} aria-label="Facebook"><Facebook size={18} /></a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }} aria-label="Twitter"><Twitter size={18} /></a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" style={{ color: 'white' }} aria-label="LinkedIn"><Linkedin size={18} /></a>
                </div>
              </div>
              
              <div className="footer-col">
                <h3>Quick Links</h3>
                <ul className="footer-links">
                  <li><Link to="/">Home</Link></li>
                  <li><Link to="/about">About Us</Link></li>
                  <li><Link to="/products">Products</Link></li>
                  <li><Link to="/investors">Investor Relations</Link></li>
                  <li><Link to="/notices">Notice & Publications</Link></li>
                  <li><Link to="/careers">Career</Link></li>
                  <li><Link to="/contact">Contact</Link></li>
                </ul>
              </div>
              
              <div className="footer-col">
                <h3>Products</h3>
                <ul className="footer-links">
                  <li><Link to="/products">Micro Enterprise Loan</Link></li>
                  <li><Link to="/products">Small Enterprise Loan</Link></li>
                  <li><Link to="/products">Women Entrepreneur</Link></li>
                  <li><Link to="/products">Gold Loan</Link></li>
                </ul>
              </div>
              
              <div className="footer-col">
                <h3>Contact Us</h3>
                <ul className="footer-links" style={{ color: 'white', fontSize: '0.9rem' }}>
                  <li style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                    <MapPin size={18} style={{ minWidth: '16px' }} />
                    <span>Corporate Office, Bhubaneswar, Odisha, India</span>
                  </li>
                  <li style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                    <Phone size={18} style={{ minWidth: '16px' }} />
                    <span>0674-2303999</span>
                  </li>
                  <li style={{ display: 'flex', gap: '10px', marginBottom: '15px' }}>
                    <Mail size={18} style={{ minWidth: '16px' }} />
                    <span>contact@sabrimalafintech.com</span>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; 2026 Sabrimala Fintech Private Limited. All Rights Reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
