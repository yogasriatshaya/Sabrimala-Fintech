import React, { useState, useEffect, useRef } from 'react';
import { Target, Compass, Award, ShieldCheck, Star, Crown, Briefcase, TrendingUp, Sparkles, Linkedin, FileText, Download } from 'lucide-react';

function CountUp({ end, duration = 2000, prefix = '', suffix = '' }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );
    
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration, hasStarted]);

  return <span ref={elementRef}>{prefix}{count}{suffix}</span>;
}

function About() {
  const [selectedEvent, setSelectedEvent] = useState(null);

  const events = [
    {
      id: 1,
      src: '/images/event1.jpg',
      title: 'OSAFI Premier League 2025 Champions',
      date: 'February 2025',
      description: 'Sabrimala Fintech team clinches the championship trophy at the annual OSAFI cricket tournament, celebrating team spirit, dedication, and sportsmanship.',
      featured: true
    },
    {
      id: 3,
      src: '/images/event3.jpg',
      title: 'Award Ceremony Presentation',
      date: 'February 2025',
      description: 'The management and player squad receiving the winner\'s trophy from the OSAFI dignitaries at the closing ceremony celebrations.',
      featured: false
    },
    {
      id: 4,
      src: '/images/event4.jpg',
      title: 'Championship Handover',
      date: 'February 2025',
      description: 'Honoring our high-performing team members and sharing the joy of victory with the entire financial inclusion community.',
      featured: false
    },
    {
      id: 5,
      src: '/images/event5.jpg',
      title: 'Our Winning Team',
      date: 'February 2025',
      description: 'A proud moment for Sabrimala Fintech as the entire squad poses with the championship trophy on the pitch after a stellar tournament campaign.',
      featured: false
    },
    {
      id: 2,
      src: '/images/event2.jpg',
      title: 'Victory Celebration',
      date: 'February 2025',
      description: 'Our team captain displaying the championship trophy, representing the leadership\'s dedication to high performance, teamwork, and execution excellence.',
      featured: false
    }
  ];

  const notices = [
    {
      id: 1,
      title: "Annual General Meeting Notice 2024-25",
      date: "March 15, 2025",
      type: "Notice",
      size: "2.4 MB"
    },
    {
      id: 2,
      title: "Corporate Governance Report Q3",
      date: "January 10, 2025",
      type: "Publication",
      size: "1.8 MB"
    },
    {
      id: 3,
      title: "Fair Practice Code",
      date: "Coming Soon",
      type: "Policy",
      size: "N/A"
    },
    {
      id: 4,
      title: "Interest Rate Policy & Lending Guidelines",
      date: "November 20, 2024",
      type: "Policy",
      size: "1.5 MB"
    }
  ];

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
        {/* SVG definitions for linear gradients used by cards */}
        <svg style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }} aria-hidden="true">
          <defs>
            <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="50%" stopColor="#14B8A6" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id="cardWaveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(37, 99, 235, 0.12)" />
              <stop offset="100%" stopColor="rgba(20, 184, 166, 0.12)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Background Glow Orbs */}
        <div className="luxury-glow-orb orb-1"></div>
        <div className="luxury-glow-orb orb-2"></div>
        <div className="luxury-glow-orb orb-3"></div>

        {/* Floating Geometric Shapes */}
        <div className="luxury-shape shape-circle" style={{ top: '15%', left: '8%', animationDelay: '0s' }}></div>
        <div className="luxury-shape shape-square" style={{ top: '65%', left: '4%', animationDelay: '2s' }}></div>
        <div className="luxury-shape shape-triangle" style={{ top: '25%', right: '10%', animationDelay: '4s' }}></div>
        <div className="luxury-shape shape-circle" style={{ bottom: '15%', right: '12%', animationDelay: '1s' }}></div>

        {/* Floating Background Particles */}
        <div className="luxury-particle" style={{ left: '12%', animationDelay: '0s', animationDuration: '9s' }}></div>
        <div className="luxury-particle" style={{ left: '28%', animationDelay: '3s', animationDuration: '13s' }}></div>
        <div className="luxury-particle" style={{ left: '45%', animationDelay: '1.5s', animationDuration: '11s' }}></div>
        <div className="luxury-particle" style={{ left: '68%', animationDelay: '4.5s', animationDuration: '15s' }}></div>
        <div className="luxury-particle" style={{ left: '82%', animationDelay: '2.5s', animationDuration: '10s' }}></div>

        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px', position: 'relative', zIndex: 2 }}>
            <span className="luxury-section-subtitle">Visionary Minds</span>
            <h2 className="luxury-section-title">Leadership Team</h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
              <div style={{ height: '3px', width: '80px', background: 'linear-gradient(90deg, transparent, var(--lx-teal))' }}></div>
              <Star style={{ color: 'var(--lx-gold)', fill: 'var(--lx-gold)' }} size={24} />
              <div style={{ height: '3px', width: '80px', background: 'linear-gradient(270deg, transparent, var(--lx-teal))' }}></div>
            </div>
            <p className="luxury-section-desc" style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.15rem' }}>
              Meet the corporate visionaries driving Sabrimala Fintech towards a future of inclusive growth, empowerment, and financial innovation.
            </p>
          </div>

          <div className="luxury-team-grid">
            {/* Team Member 1 */}
            <div className="luxury-executive-card">
              <div className="luxury-profile-wrapper">
                <svg className="luxury-profile-ring-svg" viewBox="0 0 170 170">
                  <circle className="luxury-profile-ring-bg" cx="85" cy="85" r="75" />
                  <circle 
                    className="luxury-profile-ring-active" 
                    cx="85" 
                    cy="85" 
                    r="75" 
                    strokeDashoffset="98" /* 80% progress */
                  />
                </svg>
                <img src="/images/ashish_dash.png" alt="Mr. Ashish Kumar Dash" className="luxury-profile-img" />
                <div className="luxury-achievement-badge" title="Founder Director">
                  <Crown size={18} />
                </div>
              </div>
              <h3 className="luxury-executive-name">Mr. Ashish Kumar Dash</h3>
              <div className="luxury-executive-role">Director</div>
              <p className="luxury-executive-statement">"Empowering the underserved through strategic micro-lending and dynamic operational leadership."</p>
              <div className="luxury-expertise-badges">
                <span className="luxury-badge">Strategy</span>
                <span className="luxury-badge">Growth</span>
                <span className="luxury-badge">Banking</span>
              </div>
              <div className="luxury-card-footer">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="luxury-social-btn" aria-label="LinkedIn Profile">
                  <Linkedin size={20} />
                </a>
              </div>
              <svg className="luxury-card-wave" viewBox="0 0 100 40" preserveAspectRatio="none">
                <path d="M0,20 C30,40 70,0 100,20 L100,40 L0,40 Z" />
              </svg>
            </div>

            {/* Team Member 2 */}
            <div className="luxury-executive-card">
              <div className="luxury-profile-wrapper">
                <svg className="luxury-profile-ring-svg" viewBox="0 0 170 170">
                  <circle className="luxury-profile-ring-bg" cx="85" cy="85" r="75" />
                  <circle 
                    className="luxury-profile-ring-active" 
                    cx="85" 
                    cy="85" 
                    r="75" 
                    strokeDashoffset="73.5" /* 85% progress */
                  />
                </svg>
                <img src="/images/ashutosh_mishra.png" alt="Mr. Ashutosh Mishra" className="luxury-profile-img" />
                <div className="luxury-achievement-badge" title="Operations Excellence">
                  <TrendingUp size={18} />
                </div>
              </div>
              <h3 className="luxury-executive-name">Mr. Ashutosh Mishra</h3>
              <div className="luxury-executive-role">Director</div>
              <p className="luxury-executive-statement">"Fostering financial resilience via robust risk management and execution excellence."</p>
              <div className="luxury-expertise-badges">
                <span className="luxury-badge">Audit</span>
                <span className="luxury-badge">Risk</span>
                <span className="luxury-badge">Operations</span>
              </div>
              <div className="luxury-card-footer">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="luxury-social-btn" aria-label="LinkedIn Profile">
                  <Linkedin size={20} />
                </a>
              </div>
              <svg className="luxury-card-wave" viewBox="0 0 100 40" preserveAspectRatio="none">
                <path d="M0,20 C30,40 70,0 100,20 L100,40 L0,40 Z" />
              </svg>
            </div>

            {/* Team Member 3 */}
            <div className="luxury-executive-card">
              <div className="luxury-profile-wrapper">
                <svg className="luxury-profile-ring-svg" viewBox="0 0 170 170">
                  <circle className="luxury-profile-ring-bg" cx="85" cy="85" r="75" />
                  <circle 
                    className="luxury-profile-ring-active" 
                    cx="85" 
                    cy="85" 
                    r="75" 
                    strokeDashoffset="24.5" /* 95% progress */
                  />
                </svg>
                <img src="/images/ajit_sabat.png" alt="Dr. Ajit Kumar Sabat" className="luxury-profile-img" />
                <div className="luxury-achievement-badge" title="Industry Veteran">
                  <Sparkles size={18} />
                </div>
              </div>
              <h3 className="luxury-executive-name">Dr. Ajit Kumar Sabat</h3>
              <div className="luxury-executive-role">Director</div>
              <p className="luxury-executive-statement">"Driving systemic transformation and scale through innovative financial inclusion models."</p>
              <div className="luxury-expertise-badges">
                <span className="luxury-badge">Operations</span>
                <span className="luxury-badge">Scale</span>
                <span className="luxury-badge">Microfinance</span>
              </div>
              <div className="luxury-card-footer">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="luxury-social-btn" aria-label="LinkedIn Profile">
                  <Linkedin size={20} />
                </a>
              </div>
              <svg className="luxury-card-wave" viewBox="0 0 100 40" preserveAspectRatio="none">
                <path d="M0,20 C30,40 70,0 100,20 L100,40 L0,40 Z" />
              </svg>
            </div>

            {/* Team Member 4 */}
            <div className="luxury-executive-card">
              <div className="luxury-profile-wrapper">
                <svg className="luxury-profile-ring-svg" viewBox="0 0 170 170">
                  <circle className="luxury-profile-ring-bg" cx="85" cy="85" r="75" />
                  <circle 
                    className="luxury-profile-ring-active" 
                    cx="85" 
                    cy="85" 
                    r="75" 
                    strokeDashoffset="49" /* 90% progress */
                  />
                </svg>
                <img src="/images/rupak_dassarma.png" alt="Mr. Rupak Dassarma" className="luxury-profile-img" />
                <div className="luxury-achievement-badge" title="Risk & Compliance Head">
                  <ShieldCheck size={18} />
                </div>
              </div>
              <h3 className="luxury-executive-name">Mr. Rupak Dassarma</h3>
              <div className="luxury-executive-role">Credit Head</div>
              <p className="luxury-executive-statement">"Ensuring sustainable portfolio health while maximizing accessible credit opportunities."</p>
              <div className="luxury-expertise-badges">
                <span className="luxury-badge">Credit</span>
                <span className="luxury-badge">Risk</span>
                <span className="luxury-badge">Compliance</span>
              </div>
              <div className="luxury-card-footer">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="luxury-social-btn" aria-label="LinkedIn Profile">
                  <Linkedin size={20} />
                </a>
              </div>
              <svg className="luxury-card-wave" viewBox="0 0 100 40" preserveAspectRatio="none">
                <path d="M0,20 C30,40 70,0 100,20 L100,40 L0,40 Z" />
              </svg>
            </div>
          </div>
        </div>
        <div className="wave-bottom">
          <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="shape-fill"></path>
          </svg>
        </div>
      </section>

      {/* Media & Events Section */}
      <section className="media-events-section" id="media-events">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '50px', position: 'relative', zIndex: 2 }}>
            <span className="luxury-section-subtitle">Sabrimala in Action</span>
            <h2 className="luxury-section-title">Media & Events</h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
              <div style={{ height: '3px', width: '80px', background: 'linear-gradient(90deg, transparent, var(--lx-teal))' }}></div>
              <Star style={{ color: 'var(--lx-gold)', fill: 'var(--lx-gold)' }} size={24} />
              <div style={{ height: '3px', width: '80px', background: 'linear-gradient(270deg, transparent, var(--lx-teal))' }}></div>
            </div>
            <p className="luxury-section-desc" style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.15rem' }}>
              Highlights of our corporate life, sports events, community drives, and achievements that strengthen our team synergy.
            </p>
          </div>

          <div className="media-events-grid">
            {events.map((event) => (
              <div 
                key={event.id} 
                className={`media-event-card ${event.featured ? 'featured' : ''}`}
                onClick={() => setSelectedEvent(event)}
              >
                <div className="media-event-img-wrapper">
                  <img src={event.src} alt={event.title} className="media-event-img" />
                </div>
                <div className="media-event-info-overlay">
                  <span className="media-event-date">{event.date}</span>
                  <h3 className="media-event-title">{event.title}</h3>
                  <p className="media-event-desc">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notice & Publications Section */}
      <section className="notice-publications-section" id="notice-publications" style={{ backgroundColor: 'var(--bg-color)', padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '50px', position: 'relative', zIndex: 2 }}>
            <span className="luxury-section-subtitle" style={{ color: 'var(--lx-teal)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem', display: 'block', marginBottom: '10px' }}>Stay Informed</span>
            <h2 className="luxury-section-title" style={{ color: '#1e293b', fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '20px' }}>Notice & Publications</h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '20px' }}>
              <div style={{ height: '3px', width: '80px', background: 'linear-gradient(90deg, transparent, var(--lx-teal))' }}></div>
              <Star style={{ color: 'var(--lx-gold)', fill: 'var(--lx-gold)' }} size={24} />
              <div style={{ height: '3px', width: '80px', background: 'linear-gradient(270deg, transparent, var(--lx-teal))' }}></div>
            </div>
            <p className="luxury-section-desc" style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.15rem', color: 'var(--text-muted)' }}>
              Access our latest corporate announcements, policy updates, and statutory publications.
            </p>
          </div>

          <div className="notice-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
            {notices.map((notice) => (
              <div key={notice.id} className="notice-card" style={{ 
                backgroundColor: 'var(--surface-color)', 
                borderRadius: '16px', 
                padding: '30px', 
                boxShadow: '0 10px 30px -10px rgba(0,0,0,0.05)', 
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }} onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 20px 40px -15px rgba(0,0,0,0.1)'; }}
                 onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 30px -10px rgba(0,0,0,0.05)'; }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', flex: 1 }}>
                  <div className="notice-icon-wrapper" style={{ 
                    padding: '12px', 
                    background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(20, 184, 166, 0.1) 100%)', 
                    borderRadius: '12px',
                    color: 'var(--lx-royal)'
                  }}>
                    <FileText size={28} />
                  </div>
                  <div className="notice-content" style={{ flex: 1 }}>
                    <div className="notice-meta" style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap' }}>
                      <span className="notice-date" style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '500' }}>{notice.date}</span>
                      <span style={{ color: 'var(--border-color)' }}>•</span>
                      <span className="notice-type" style={{ fontSize: '0.8rem', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--lx-gold)', padding: '2px 8px', borderRadius: '4px', fontWeight: '600' }}>{notice.type}</span>
                    </div>
                    <h3 className="notice-title" style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--text-main)', marginBottom: '15px', lineHeight: '1.4' }}>{notice.title}</h3>
                  </div>
                </div>
                <div className="notice-action" style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px dashed var(--border-color)', display: 'flex', justifyContent: 'flex-end' }}>
                  <button className="notice-download-btn" style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '8px', 
                    background: 'none', 
                    border: 'none', 
                    color: 'var(--lx-teal)', 
                    fontWeight: '600', 
                    cursor: 'pointer',
                    fontSize: '0.95rem'
                  }} aria-label={notice.size === 'N/A' ? 'Coming Soon' : 'Download Document'} disabled={notice.size === 'N/A'}>
                    {notice.size !== 'N/A' && <Download size={18} />}
                    <span>{notice.size === 'N/A' ? 'Coming Soon' : `Download (${notice.size})`}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedEvent && (
        <div className="media-lightbox-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="media-lightbox-content" onClick={e => e.stopPropagation()}>
            <button className="media-lightbox-close" onClick={() => setSelectedEvent(null)} aria-label="Close lightbox">&times;</button>
            <img src={selectedEvent.src} alt={selectedEvent.title} className="media-lightbox-img" />
            <div className="media-lightbox-caption">
              <span className="media-event-date" style={{ display: 'block', marginBottom: '5px' }}>{selectedEvent.date}</span>
              <h3>{selectedEvent.title}</h3>
              <p>{selectedEvent.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default About;
