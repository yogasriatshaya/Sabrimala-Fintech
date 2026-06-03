import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Store, Users, Factory, ArrowRight, Quote, Coins } from 'lucide-react';

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title" style={{ display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'flex-start', margin: '0 0 25px 0', lineHeight: 1.1 }}>
              <span style={{ 
                backgroundColor: '#F97316', 
                color: 'white', 
                padding: '8px 24px', 
                borderRadius: '6px',
                fontSize: '2.6rem',
                fontWeight: '900',
                display: 'inline-block',
                boxShadow: 'var(--shadow-md)',
                letterSpacing: '-0.5px'
              }}>EMPOWERING GROWTH</span>
              <span style={{ 
                backgroundColor: 'var(--primary-blue)', 
                color: 'white', 
                padding: '8px 24px', 
                borderRadius: '6px',
                fontSize: '2.6rem',
                fontWeight: '900',
                display: 'inline-block',
                boxShadow: 'var(--shadow-md)',
                letterSpacing: '-0.5px'
              }}>ENABLING DREAMS</span>
            </h1>
            <p className="hero-text">We provide accessible financial solutions to Micro Enterprises, Women Entrepreneurs, and MSMEs to drive rural empowerment and economic inclusion.</p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <Link to="/products" className="btn btn-primary">Explore Loans</Link>
              <Link to="/contact" className="btn btn-outline">Partner With Us</Link>
            </div>
          </div>
          <div className="hero-image-wrapper">
            <div style={{
              border: '12px solid var(--border-color)',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-lg), 0 25px 50px -12px rgba(0,0,0,0.15)',
              background: 'var(--surface-color)',
              transition: 'border-color 0.3s ease'
            }}>
              <img 
                src="https://images.unsplash.com/photo-1556740714-a8395b3bf30f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Woman Entrepreneur" 
                className="hero-image" 
                style={{ border: 'none', height: '400px', display: 'block' }}
              />
            </div>
            <div className="hero-badge" style={{ bottom: '-10px', left: '-10px' }}>
              <div className="hero-badge-icon">
                <ShieldCheck size={24} />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: 'var(--text-main)' }}>RBI Licensed</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Trusted NBFC</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container stats-grid">
          <div className="stat-item">
            <div className="stat-number">50K+</div>
            <div className="stat-label">Lives Impacted</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">₹100Cr+</div>
            <div className="stat-label">Loans Disbursed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">15+</div>
            <div className="stat-label">Branches</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">85%</div>
            <div className="stat-label">Women Entrepreneurs</div>
          </div>
        </div>
      </section>

      {/* Core Services Preview */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">What We Offer</span>
            <h2 className="section-title">Financial Solutions Designed for You</h2>
            <p>Tailored loan products to meet the unique needs of businesses at every stage of their journey.</p>
          </div>
          
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '30px' }}>
            
            {/* Column 1: Micro Enterprise Loans */}
            <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left', padding: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '15px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  backgroundColor: 'rgba(249, 115, 22, 0.1)', 
                  color: '#F97316', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Store size={20} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '700', margin: 0, color: 'var(--text-main)' }}>Micro Enterprise</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '15px', flexGrow: 1 }}>
                Quick capital injection for small shop owners and independent traders to scale operations.
              </p>
              <Link to="/products" style={{ color: '#F97316', fontWeight: '600', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                Learn more »
              </Link>
            </div>

            {/* Column 2: Women Entrepreneur Loans */}
            <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left', padding: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '15px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  backgroundColor: 'rgba(37, 99, 235, 0.1)', 
                  color: 'var(--secondary-blue)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Users size={20} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '700', margin: 0, color: 'var(--text-main)' }}>Women Entrepreneur</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '15px', flexGrow: 1 }}>
                Specialized credit lines with competitive rates to empower women-led businesses.
              </p>
              <Link to="/products" style={{ color: '#F97316', fontWeight: '600', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                Learn more »
              </Link>
            </div>

            {/* Column 3: MSME Loans */}
            <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left', padding: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '15px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  backgroundColor: 'rgba(16, 185, 129, 0.1)', 
                  color: 'var(--primary-green)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Factory size={20} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '700', margin: 0, color: 'var(--text-main)' }}>MSME Growth</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '15px', flexGrow: 1 }}>
                Substantial financing for machinery, infrastructure, and working capital needs.
              </p>
              <Link to="/products" style={{ color: '#F97316', fontWeight: '600', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                Learn more »
              </Link>
            </div>

            {/* Column 4: Gold Loans */}
            <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left', padding: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '15px' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  backgroundColor: 'rgba(234, 179, 8, 0.1)', 
                  color: '#eab308', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Coins size={20} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '700', margin: 0, color: 'var(--text-main)' }}>Gold Loans</h3>
              </div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6', marginBottom: '15px', flexGrow: 1 }}>
                Instant liquidity against your gold ornaments with minimal paperwork and competitive interest rates.
              </p>
              <Link to="/products" style={{ color: '#F97316', fontWeight: '600', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                Learn more »
              </Link>
            </div>

          </div>
          
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/products" className="btn btn-primary">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Customer Success Stories */}
      <section className="section" style={{ backgroundColor: 'var(--surface-color)', transition: 'background-color 0.3s ease' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '50px', alignItems: 'center' }}>
            <div style={{ flex: '1 1 350px', maxWidth: '500px' }}>
              <img 
                src="/images/satya.png" 
                alt="Mr. Satya" 
                style={{ width: '100%', height: 'auto', objectFit: 'cover', display: 'block', borderRadius: '8px' }} 
              />
            </div>
            <div style={{ flex: '2 1 500px' }}>
              <h3 style={{ color: 'var(--text-muted)', fontSize: '2rem', marginBottom: '10px', fontWeight: '600' }}>Customer Success & Stories</h3>
              <h2 style={{ color: '#f39c12', fontSize: '2.5rem', marginBottom: '25px', fontWeight: 'bold' }}>Mr. Satya (Bhubaneswar)</h2>
              <p style={{ color: 'var(--text-main)', lineHeight: '1.9', fontSize: '1.1rem' }}>
                Satya is a skilled Barber from the suburbs of Bhubaneswar, had been struggling to setup an attractive Saloon. Form the neighbouring shopkeepers he came to know about Sabrimala Fintech and approached a loan for working capital reequipments to purchase cutting-edge tools for his Saloon. With the funds from Sabrimala Fintech, he managed to purchase cutting-edge tools and better cosmetics for his Saloon. Outcome: – Within a month’s time his turnover was skyrocketed and now he is living a happy life with stable income. Funds from Sabrimala Fintech helped him in providing self-employment and maintaining sustainable livelihoods.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
