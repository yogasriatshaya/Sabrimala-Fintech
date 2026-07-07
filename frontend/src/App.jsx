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
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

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

// Scroll to top or handle anchor hash on route change
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  React.useEffect(() => {
    if (hash) {
      // Small timeout to allow the DOM to render before searching for element
      setTimeout(() => {
        const element = document.getElementById(hash.substring(1));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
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
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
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
        <header className="header" style={{ backgroundColor: 'var(--bg-color)', backdropFilter: 'none', borderBottom: '1px solid var(--border-color)', borderTop: 'none', boxShadow: 'none' }}>
          <nav className="nav-container" style={{ height: '80px' }}>
            <Link to="/" className="logo" onClick={() => setMobileMenuOpen(false)} style={{ gap: '12px', display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
              <LogoIcon />
              <div className="logo-text" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.6rem', borderBottom: '2px solid var(--text-main)', color: 'var(--text-main)' }}>Sabrimala Fintech</div>
            </Link>
            
            <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            
            <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
              <NavLink to="/about" onClick={() => setMobileMenuOpen(false)}>About</NavLink>
              <NavLink to="/products" onClick={() => setMobileMenuOpen(false)}>Loans</NavLink>
              <NavLink to="/#how" onClick={() => setMobileMenuOpen(false)}>How it works</NavLink>
              <NavLink to="/fair-practice-code" onClick={() => setMobileMenuOpen(false)}>Eligibility</NavLink>
              <NavLink to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</NavLink>
              <div className="mobile-header-actions">
                {user ? (
                  <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px', 
                    textDecoration: 'none', 
                    color: 'var(--text-main)', 
                    fontWeight: '500',
                    fontSize: '0.95rem',
                    justifyContent: 'center'
                  }}>
                    <div style={{ 
                      width: '32px', 
                      height: '32px', 
                      borderRadius: '50%', 
                      backgroundColor: 'var(--accent-gold)', 
                      color: 'white', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center',
                      fontWeight: 'bold',
                      fontSize: '0.8rem'
                    }}>
                      {user.avatar || 'U'}
                    </div>
                    <span>{user.name}</span>
                  </Link>
                ) : (
                  <Link to="/login" className="btn btn-outline" onClick={() => setMobileMenuOpen(false)} style={{ padding: '10px 24px', fontSize: '0.95rem', borderRadius: '9999px', border: '1px solid #E5E7EB', color: '#111827', width: '100%', textAlign: 'center' }}>Log in</Link>
                )}
                <Link to="/#calculator" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)} style={{ padding: '10px 24px', fontSize: '0.95rem', borderRadius: '9999px', backgroundColor: '#111827', color: 'white', border: 'none', width: '100%', textAlign: 'center' }}>Check my rate</Link>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }} className="header-actions">
              {user ? (
                <Link to="/dashboard" style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '8px', 
                  textDecoration: 'none', 
                  color: 'var(--text-main)', 
                  fontWeight: '500',
                  fontSize: '0.95rem'
                }}>
                  <div style={{ 
                    width: '32px', 
                    height: '32px', 
                    borderRadius: '50%', 
                    backgroundColor: 'var(--accent-gold)', 
                    color: 'white', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '0.8rem'
                  }}>
                    {user.avatar || 'U'}
                  </div>
                  <span className="user-name-header">{user.name}</span>
                </Link>
              ) : (
                <Link to="/login" className="btn btn-outline" style={{ padding: '10px 24px', fontSize: '0.95rem', borderRadius: '9999px', border: '1px solid #E5E7EB', color: '#111827' }}>Log in</Link>
              )}
              <Link to="/#calculator" className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '0.95rem', borderRadius: '9999px', backgroundColor: '#111827', color: 'white', border: 'none' }}>Check my rate</Link>
            </div>
          </nav>
        </header>

        {/* Main Routes */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/login" element={<Login onLogin={(u) => setUser(u)} />} />
            <Route path="/dashboard" element={<Dashboard user={user} onLogout={() => setUser(null)} />} />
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
                <div className="footer-logo" style={{ marginBottom: '20px' }}>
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
