import React from 'react';
import { Target, Compass, Award, ShieldCheck, Star } from 'lucide-react';

function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="section section-light" style={{ paddingBottom: '40px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '20px' }}>
            <h1 className="section-title">About Us</h1>
            <p>Empowering rural communities and micro-enterprises since inception.</p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section">
        <div className="container">
          <div className="grid" style={{ gridTemplateColumns: '1fr 1fr', gap: '50px' }}>
            <div className="card" style={{ borderLeft: '5px solid var(--secondary-blue)' }}>
              <div className="card-icon" style={{ background: 'rgba(37, 99, 235, 0.1)', color: 'var(--secondary-blue)' }}>
                <Target size={32} />
              </div>
              <h3 className="card-title">Our Mission</h3>
              <p>To foster financial inclusion by delivering affordable, timely, and convenient credit solutions to micro and small businesses, enabling them to realize their potential and drive sustainable economic growth.</p>
            </div>
            
            <div className="card" style={{ borderLeft: '5px solid var(--primary-green)' }}>
              <div className="card-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--primary-green)' }}>
                <Compass size={32} />
              </div>
              <h3 className="card-title">Our Vision</h3>
              <p>To be the most trusted and customer-centric financial institution in rural and semi-urban India, empowering millions of entrepreneurs, with a specific focus on uplifting women-led enterprises.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Profile & Values */}
      <section className="section section-light">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '50px', alignItems: 'center' }}>
            <div>
              <h2 style={{ marginBottom: '20px', color: 'var(--primary-blue)' }}>Who We Are</h2>
              <p>Sabrimala Fintech Private Limited is an RBI-registered Non-Banking Financial Company (NBFC). We operate primarily in underserved rural and semi-urban areas, bridging the credit gap for micro, small, and medium enterprises (MSMEs) who lack access to traditional banking channels.</p>
              <p>Our business model leverages localized relationships, dynamic credit evaluation methods, and modern technology to deliver doorstep financial services with high speed and integrity.</p>
              <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Award style={{ color: 'var(--primary-green)' }} /> <span>RBI Licensed</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <ShieldCheck style={{ color: 'var(--primary-green)' }} /> <span>Customer Centric</span>
                </div>
              </div>
            </div>
            <div style={{ backgroundColor: 'var(--surface-color)', padding: '30px', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)', borderTop: '5px solid var(--primary-blue)' }}>
              <h3 style={{ color: 'var(--primary-blue)', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Award size={24} /> Leadership Value
              </h3>
              <p style={{ lineHeight: '1.6', fontSize: '15px', color: 'var(--text-color)' }}>
                Our Management i.e. Promoters and Board of Directors consist of qualified and competent young, dynamic personalities, Ex-Banker and Ex-RBI retired personnel having more than decades of experiences in the field of operations, management of retail banking, micro-finance, loan syndication and recovery, investment and fund management as well banking regulation, department of non-banking supervision, foreign exchange and currency management, financial inclusion and development monitoring, risk monitoring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="section" style={{ backgroundColor: 'var(--bg-color)', padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ color: '#1e293b', fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '20px', letterSpacing: '-0.5px' }}>Board of Directors</h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
              <div style={{ height: '3px', width: '80px', background: 'linear-gradient(90deg, transparent, #f97316)' }}></div>
              <Star style={{ color: '#f97316', fill: '#f97316' }} size={24} />
              <div style={{ height: '3px', width: '80px', background: 'linear-gradient(270deg, transparent, #f97316)' }}></div>
            </div>
          </div>
          
          <div style={{ 
            backgroundColor: 'var(--surface-color)', 
            borderRadius: '24px', 
            padding: '50px', 
            boxShadow: '0 20px 40px -15px rgba(0,0,0,0.05)', 
            border: '1px solid var(--border-color)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Decorative background element */}
            <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }}></div>
            
            <div style={{ display: 'flex', gap: '50px', flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <div style={{ flexShrink: 0, margin: '0 auto' }}>
                <div style={{ 
                  padding: '8px', 
                  background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)', 
                  borderRadius: '24px',
                  boxShadow: '0 10px 25px -5px rgba(249, 115, 22, 0.3)'
                }}>
                  <img 
                    src="/images/prakash_sahoo.png" 
                    alt="Mr. Prakash Chandra Sahoo" 
                    style={{ width: '220px', height: '280px', borderRadius: '16px', objectFit: 'cover', display: 'block', border: '4px solid #fff' }}
                  />
                </div>
              </div>
              <div style={{ flex: 1, minWidth: '300px' }}>
                <h3 style={{ color: 'var(--text-main)', fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>Mr. Prakash Chandra Sahoo</h3>
                <h4 style={{ color: '#f97316', fontSize: '1.15rem', fontWeight: '600', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>(Professional Non-Executive Director - Advisor to Board)</h4>
                
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '30px', fontWeight: '500', display: 'inline-block', padding: '8px 16px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  🎓 M. Sc. Physics-IIT Mumbai, CAIIB, MS-Policy Economics –University of Illinois-USA
                </p>
                
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.1rem' }}>
                  Mr. Prakash Chandra Sahoo is a Professional Non-Executive Director of Sabrimala Fintech Pvt Ltd. Before joining the Sabrimala Fintech Pvt Ltd he served as a Regional Director with Reserve Bank of India, Ahmadabad, Gujarat and UTs of Daman. He has 34 years of working experience with Reserve Bank of India. In Reserve Bank of India he was heading in various Departments like Department of Banking Regulation, Department of Non-Banking Supervision, Foreign Exchange Department, Department of Currency Management, Financial Inclusion and Development Department and Risk Monitoring Department. He plays major role in guiding and advising the Company/Board for the ethical lending and regulatory compliances.
                </p>
              </div>
            </div>
          </div>
          
          <div style={{ 
            backgroundColor: 'var(--surface-color)', 
            borderRadius: '24px', 
            padding: '50px', 
            boxShadow: '0 20px 40px -15px rgba(0,0,0,0.05)', 
            border: '1px solid var(--border-color)',
            position: 'relative',
            overflow: 'hidden',
            marginTop: '40px'
          }}>
            {/* Decorative background element */}
            <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }}></div>
            
            <div style={{ display: 'flex', gap: '50px', flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <div style={{ flexShrink: 0, margin: '0 auto' }}>
                <div style={{ 
                  padding: '8px', 
                  background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)', 
                  borderRadius: '24px',
                  boxShadow: '0 10px 25px -5px rgba(249, 115, 22, 0.3)'
                }}>
                  <img 
                    src="/images/ashish_dash.png" 
                    alt="Mr. Ashish Kumar Dash" 
                    style={{ width: '220px', height: '280px', borderRadius: '16px', objectFit: 'cover', display: 'block', border: '4px solid #fff' }}
                  />
                </div>
              </div>
              <div style={{ flex: 1, minWidth: '300px' }}>
                <h3 style={{ color: 'var(--text-main)', fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>Mr. Ashish Kumar Dash</h3>
                <h4 style={{ color: '#f97316', fontSize: '1.15rem', fontWeight: '600', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>(Director)</h4>
                
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '30px', fontWeight: '500', display: 'inline-block', padding: '8px 16px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  💼 Founder & Director
                </p>
                
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.1rem' }}>
                  Mr. Ashish Kumar Dash is the Founder of the Sabrimala Fintech Pvt Ltd. Before Joining, he worked at Axis Bank Limited. He has 12 years of experience in retail banking, Gold loan, MSME lending & MFI lending. He plays a vital role in decision making and Management of the company.
                </p>
              </div>
            </div>
          </div>
          
          <div style={{ 
            backgroundColor: 'var(--surface-color)', 
            borderRadius: '24px', 
            padding: '50px', 
            boxShadow: '0 20px 40px -15px rgba(0,0,0,0.05)', 
            border: '1px solid var(--border-color)',
            position: 'relative',
            overflow: 'hidden',
            marginTop: '40px'
          }}>
            {/* Decorative background element */}
            <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }}></div>
            
            <div style={{ display: 'flex', gap: '50px', flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <div style={{ flexShrink: 0, margin: '0 auto' }}>
                <div style={{ 
                  padding: '8px', 
                  background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)', 
                  borderRadius: '24px',
                  boxShadow: '0 10px 25px -5px rgba(249, 115, 22, 0.3)'
                }}>
                  <img 
                    src="/images/ashutosh_mishra.png" 
                    alt="Mr. Ashutosh Mishra" 
                    style={{ width: '220px', height: '280px', borderRadius: '16px', objectFit: 'cover', display: 'block', border: '4px solid #fff' }}
                  />
                </div>
              </div>
              <div style={{ flex: 1, minWidth: '300px' }}>
                <h3 style={{ color: 'var(--text-main)', fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>Mr. Ashutosh Mishra</h3>
                <h4 style={{ color: '#f97316', fontSize: '1.15rem', fontWeight: '600', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>(Director)</h4>
                
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '30px', fontWeight: '500', display: 'inline-block', padding: '8px 16px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  🎓 MBA & Master of Commerce in Finance
                </p>
                
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.1rem' }}>
                  Mr. Ashutosh Mishra is a Relationship oriented, result-driven, and self-motivated professional with over 13 years of experience in financial services across the sector with broad expertise in audit & risk management, executive coaching, business operations, and analysis.
                </p>
              </div>
            </div>
          </div>
          
          <div style={{ 
            backgroundColor: 'var(--surface-color)', 
            borderRadius: '24px', 
            padding: '50px', 
            boxShadow: '0 20px 40px -15px rgba(0,0,0,0.05)', 
            border: '1px solid var(--border-color)',
            position: 'relative',
            overflow: 'hidden',
            marginTop: '40px'
          }}>
            {/* Decorative background element */}
            <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }}></div>
            
            <div style={{ display: 'flex', gap: '50px', flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <div style={{ flexShrink: 0, margin: '0 auto' }}>
                <div style={{ 
                  padding: '8px', 
                  background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)', 
                  borderRadius: '24px',
                  boxShadow: '0 10px 25px -5px rgba(249, 115, 22, 0.3)'
                }}>
                  <img 
                    src="/images/ajit_sabat.png" 
                    alt="Dr. Ajit Kumar Sabat" 
                    style={{ width: '220px', height: '280px', borderRadius: '16px', objectFit: 'cover', display: 'block', border: '4px solid #fff' }}
                  />
                </div>
              </div>
              <div style={{ flex: 1, minWidth: '300px' }}>
                <h3 style={{ color: 'var(--text-main)', fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>Dr. Ajit Kumar Sabat</h3>
                <h4 style={{ color: '#f97316', fontSize: '1.15rem', fontWeight: '600', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>(Director)</h4>
                
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '30px', fontWeight: '500', display: 'inline-block', padding: '8px 16px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  🎓 PGDRM (XIMB), B.V.Sc & A.H (OUAT)
                </p>
                
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.1rem' }}>
                  Dr. Ajit Kumar Sabat is a seasoned professional with over 19 years of leadership experience in microfinance, business development, and strategic operations. As Senior Vice President at Muthoot Microfin Ltd., he handled the operations of Eastern and Western India , driving digital transformation, portfolio growth, and customer empowerment. His previous roles at Asirvad Microfinance, Sahayata Microfinance, and SKS Microfinance highlight his expertise in launching new markets, streamlining operations, and leading high-performing teams across India. A specialist in risk management, product innovation, and digital solutions, Dr. Sabat is known for achieving exceptional portfolio performance and operational efficiency. He holds a PGDRM from Xavier Institute of Management and a B.V.Sc & A.H from OUAT. His collaborative leadership and stakeholder management have earned him accolades and international exposure, solidifying his reputation as a transformative force in the microfinance sector.
                </p>
              </div>
            </div>
          </div>
          
          <div style={{ 
            backgroundColor: 'var(--surface-color)', 
            borderRadius: '24px', 
            padding: '50px', 
            boxShadow: '0 20px 40px -15px rgba(0,0,0,0.05)', 
            border: '1px solid var(--border-color)',
            position: 'relative',
            overflow: 'hidden',
            marginTop: '40px'
          }}>
            {/* Decorative background element */}
            <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }}></div>
            
            <div style={{ display: 'flex', gap: '50px', flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <div style={{ flexShrink: 0, margin: '0 auto' }}>
                <div style={{ 
                  padding: '8px', 
                  background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)', 
                  borderRadius: '24px',
                  boxShadow: '0 10px 25px -5px rgba(249, 115, 22, 0.3)'
                }}>
                  <img 
                    src="/images/arun_dash.png" 
                    alt="Mr. Arun Kumar Dash" 
                    style={{ width: '220px', height: '280px', borderRadius: '16px', objectFit: 'cover', display: 'block', border: '4px solid #fff' }}
                  />
                </div>
              </div>
              <div style={{ flex: 1, minWidth: '300px' }}>
                <h3 style={{ color: 'var(--text-main)', fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>Mr. Arun Kumar Dash</h3>
                <h4 style={{ color: '#f97316', fontSize: '1.15rem', fontWeight: '600', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>(Non-Executive Director)</h4>
                
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '30px', fontWeight: '500', display: 'inline-block', padding: '8px 16px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  🎓 Chartered Accountant (ICAI) & IIM Kolkata Alumnus
                </p>
                
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.1rem' }}>
                  Mr. Arun Kumar Dash is a Professional Non-Executive Director of Sabrimala Fintech Pvt Ltd. He is also a Chartered Accountant by profession and a Fellow Member of ICAI. He has more than 25 years of expertise in the field of Business management, Business strategy, Project management, Project Finance, Business development, Treasury & fund management, financial controls & risk management. He has held senior management positions in large multinationals and Indian companies i.e. PWC, Feedback Infra, WNS, Vodafone, Mphasis, Hyva, Usha Martin etc. He has also pursued Senior Management Program from IIM Kolkata and also qualified Independent Directorship Certification Course. He advises and assists the Board in respect to financial affair of the Company.
                </p>
              </div>
            </div>
          </div>
          
          <div style={{ 
            backgroundColor: 'var(--surface-color)', 
            borderRadius: '24px', 
            padding: '50px', 
            boxShadow: '0 20px 40px -15px rgba(0,0,0,0.05)', 
            border: '1px solid var(--border-color)',
            position: 'relative',
            overflow: 'hidden',
            marginTop: '40px'
          }}>
            {/* Decorative background element */}
            <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(249,115,22,0.05) 0%, transparent 70%)', borderRadius: '50%', zIndex: 0 }}></div>
            
            <div style={{ display: 'flex', gap: '50px', flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
              <div style={{ flexShrink: 0, margin: '0 auto' }}>
                <div style={{ 
                  padding: '8px', 
                  background: 'linear-gradient(135deg, #f97316 0%, #fb923c 100%)', 
                  borderRadius: '24px',
                  boxShadow: '0 10px 25px -5px rgba(249, 115, 22, 0.3)'
                }}>
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
                    alt="Ms. Alottirna" 
                    style={{ width: '220px', height: '280px', borderRadius: '16px', objectFit: 'cover', display: 'block', border: '4px solid #fff' }}
                  />
                </div>
              </div>
              <div style={{ flex: 1, minWidth: '300px' }}>
                <h3 style={{ color: 'var(--text-main)', fontSize: '2rem', fontWeight: 'bold', marginBottom: '8px' }}>Ms. Alottirna</h3>
                <h4 style={{ color: '#f97316', fontSize: '1.15rem', fontWeight: '600', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>(Non-Executive Women Director)</h4>
                
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '30px', fontWeight: '500', display: 'inline-block', padding: '8px 16px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
                  🎓 Psychology & Management Expertise
                </p>
                
                <p style={{ color: 'var(--text-muted)', lineHeight: '1.9', fontSize: '1.1rem' }}>
                  Ms. Alottirna has joined as a Director. A passionate and driven individual, she brings a unique blend of skills and experiences to the table. She leverages her skills in psychology and management to drive business growth and development. Her expertise in human behavior and motivations enables her to build high-performing teams and drive results-oriented strategies.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Luxury Leadership Team Section */}
      <section className="luxury-leadership-section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px', position: 'relative', zIndex: 2 }}>
            <h2 style={{ color: 'var(--text-main)', fontSize: '3rem', fontWeight: '800', marginBottom: '20px', letterSpacing: '-0.5px' }}>Leadership Team</h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px' }}>
              <div style={{ height: '3px', width: '80px', background: 'linear-gradient(90deg, transparent, #F97316)' }}></div>
              <Star style={{ color: '#F97316', fill: '#F97316' }} size={24} />
              <div style={{ height: '3px', width: '80px', background: 'linear-gradient(270deg, transparent, #F97316)' }}></div>
            </div>
            <p style={{ marginTop: '20px', color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '700px', margin: '20px auto 0', lineHeight: 1.6 }}>
              Meet the visionary minds driving Sabrimala Fintech towards a future of inclusive growth and unparalleled financial innovation.
            </p>
          </div>

          <div className="luxury-stats-banner">
            <div className="luxury-stat-item">
              <div className="luxury-stat-value">20+</div>
              <div className="luxury-stat-label">Years Experience</div>
            </div>
            <div className="luxury-stat-item">
              <div className="luxury-stat-value">1M+</div>
              <div className="luxury-stat-label">Customers Served</div>
            </div>
            <div className="luxury-stat-item">
              <div className="luxury-stat-value">500+</div>
              <div className="luxury-stat-label">Rural Communities Impacted</div>
            </div>
            <div className="luxury-stat-item">
              <div className="luxury-stat-value">₹1000 Cr+</div>
              <div className="luxury-stat-label">Financial Assistance</div>
            </div>
          </div>

          <div className="luxury-team-grid">
            {/* Team Member 1 */}
            <div className="luxury-executive-card">
              <div className="luxury-profile-wrapper">
                <div className="luxury-profile-ring"></div>
                <img src="/images/ashish_dash.png" alt="Mr. Ashish Kumar Dash" className="luxury-profile-img" />
              </div>
              <h3 className="luxury-executive-name">Mr. Ashish Kumar Dash</h3>
              <div className="luxury-executive-role">Director</div>
              <p className="luxury-executive-statement">"Empowering the underserved through strategic micro-lending and dynamic operational leadership."</p>
              <div className="luxury-expertise-badges">
                <span className="luxury-badge">Strategy</span>
                <span className="luxury-badge">Growth</span>
              </div>
            </div>

            {/* Team Member 2 */}
            <div className="luxury-executive-card">
              <div className="luxury-profile-wrapper">
                <div className="luxury-profile-ring"></div>
                <img src="/images/ashutosh_mishra.png" alt="Mr. Ashutosh Mishra" className="luxury-profile-img" />
              </div>
              <h3 className="luxury-executive-name">Mr. Ashutosh Mishra</h3>
              <div className="luxury-executive-role">Director</div>
              <p className="luxury-executive-statement">"Fostering financial resilience via robust risk management and execution excellence."</p>
              <div className="luxury-expertise-badges">
                <span className="luxury-badge">Risk</span>
                <span className="luxury-badge">Finance</span>
              </div>
            </div>

            {/* Team Member 3 */}
            <div className="luxury-executive-card">
              <div className="luxury-profile-wrapper">
                <div className="luxury-profile-ring"></div>
                <img src="/images/ajit_sabat.png" alt="Dr. Ajit Kumar Sabat" className="luxury-profile-img" />
              </div>
              <h3 className="luxury-executive-name">Dr. Ajit Kumar Sabat</h3>
              <div className="luxury-executive-role">Director</div>
              <p className="luxury-executive-statement">"Driving systemic transformation and scale through innovative financial inclusion models."</p>
              <div className="luxury-expertise-badges">
                <span className="luxury-badge">Innovation</span>
                <span className="luxury-badge">Operations</span>
              </div>
            </div>

            {/* Team Member 4 */}
            <div className="luxury-executive-card">
              <div className="luxury-profile-wrapper">
                <div className="luxury-profile-ring"></div>
                <img src="/images/rupak_dassarma.png" alt="Mr. Rupak Dassarma" className="luxury-profile-img" />
              </div>
              <h3 className="luxury-executive-name">Mr. Rupak Dassarma</h3>
              <div className="luxury-executive-role">Credit Head</div>
              <p className="luxury-executive-statement">"Ensuring sustainable portfolio health while maximizing accessible credit opportunities."</p>
              <div className="luxury-expertise-badges">
                <span className="luxury-badge">Credit</span>
                <span className="luxury-badge">Compliance</span>
              </div>
            </div>
          </div>
        </div>
        <div className="wave-bottom">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
          </svg>
        </div>
      </section>
    </div>
  );
}

export default About;
