import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Newspaper, Calendar } from 'lucide-react';

function Notices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/notices')
      .then(res => res.json())
      .then(data => {
        setNotices(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
        // Fallback notices
        setNotices([
          {
            id: 1,
            title: 'Public Notice on Fair Practices Code implementation',
            date: 'May 15, 2026',
            category: 'Notice'
          },
          {
            id: 2,
            title: 'Sabrimala Fintech opens new branch in Cuttack, Odisha',
            date: 'April 10, 2026',
            category: 'Publication'
          }
        ]);
      });
  }, []);

  const getByCategory = (category) => notices.filter(item => item.category === category);

  return (
    <div>
      {/* Page Header */}
      <section className="section section-light" style={{ paddingBottom: '20px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '20px' }}>
            <h1 className="section-title">Notice & Publications</h1>
            <p>Stay updated with our latest compliance announcements and corporate news.</p>
          </div>
        </div>
      </section>

      {/* Compliance Disclosures Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-color)', paddingTop: '20px', paddingBottom: '40px' }}>
        <div className="container">
          <div className="disclosure-grid">
            
            {/* Card 1: Financial */}
            <div className="disclosure-card">
              <div>
                <h3>Financial</h3>
                <p>Coming Soon</p>
              </div>
              <button 
                className="disclosure-btn"
                onClick={() => alert('Financial documents are coming soon!')}
              >
                View Document
              </button>
            </div>

            {/* Card 2: Non-Financial */}
            <div className="disclosure-card">
              <div>
                <h3>Non-Financial</h3>
                <p>Fair Practice Code</p>
              </div>
              <Link 
                to="/fair-practice-code"
                className="disclosure-btn"
                style={{
                  display: 'inline-block',
                  textAlign: 'center',
                  textDecoration: 'none'
                }}
              >
                View Document
              </Link>
            </div>

            {/* Card 3: Schedule of Charges */}
            <div className="disclosure-card">
              <div>
                <h3>Schedule of Charges</h3>
                <p></p>
              </div>
              <Link 
                to="/schedule-of-charges"
                className="disclosure-btn"
                style={{
                  display: 'inline-block',
                  textAlign: 'center',
                  textDecoration: 'none'
                }}
              >
                View Document
              </Link>
            </div>

            {/* Card 4: Notice under SARFAESI Act-2002 */}
            <div className="disclosure-card">
              <div>
                <h3>Notice under SARFAESI Act-2002</h3>
                <p>Coming Soon</p>
              </div>
              <button 
                className="disclosure-btn"
                onClick={() => alert('Notice under SARFAESI Act-2002 is coming soon!')}
              >
                View Document
              </button>
            </div>

          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: '40px' }}>
        <div className="container">
          {loading ? (
            <p style={{ textAlign: 'center' }}>Loading notices & publications...</p>
          ) : (
            <div className="grid" style={{ gridTemplateColumns: 'var(--grid-cols-2, 1fr 1fr)', gap: '50px' }}>
              
              {/* Notices Column */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
                  <Bell style={{ color: 'var(--secondary-blue)' }} />
                  <h2 style={{ fontSize: '1.75rem', color: 'var(--primary-blue)', margin: 0 }}>Official Notices</h2>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {getByCategory('Notice').map(item => (
                    <div className="card" key={item.id} style={{ padding: '20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        <Calendar size={14} /> <span>{item.date}</span>
                      </div>
                      <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', marginBottom: 0 }}>{item.title}</h3>
                    </div>
                  ))}
                  {getByCategory('Notice').length === 0 && <p>No notices available.</p>}
                </div>
              </div>

              {/* Publications Column */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '25px' }}>
                  <Newspaper style={{ color: 'var(--primary-green)' }} />
                  <h2 style={{ fontSize: '1.75rem', color: 'var(--primary-blue)', margin: 0 }}>Publications & News</h2>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {getByCategory('Publication').map(item => (
                    <div className="card" key={item.id} style={{ padding: '20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                        <Calendar size={14} /> <span>{item.date}</span>
                      </div>
                      <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', marginBottom: 0 }}>{item.title}</h3>
                    </div>
                  ))}
                  {getByCategory('Publication').length === 0 && <p>No publications available.</p>}
                </div>
              </div>

            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Notices;
