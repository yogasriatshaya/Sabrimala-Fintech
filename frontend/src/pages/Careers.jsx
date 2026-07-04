import React, { useState } from 'react';
import { Heart, TrendingUp, Shield } from 'lucide-react';

function Careers() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [activeJob, setActiveJob] = useState(null); // Used to open application form

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id || e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    fetch('/api/apply', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to submit application');
        return res.json();
      })
      .then(data => {
        setStatus({ type: 'success', message: 'Application submitted successfully! We will get in touch soon.' });
        setFormData({ name: '', email: '', phone: '', position: '', message: '' });
        setSubmitting(false);
        setActiveJob(null);
      })
      .catch(err => {
        setStatus({ type: 'error', message: err.message || 'Something went wrong. Please try again.' });
        setSubmitting(false);
      });
  };

  const openApplyForm = (positionTitle) => {
    setFormData(prev => ({ ...prev, position: positionTitle }));
    setActiveJob(positionTitle);
    // Scroll to form
    setTimeout(() => {
      document.getElementById('apply-section').scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <div>
      <section className="hero" style={{ padding: '60px 0', background: 'linear-gradient(135deg, var(--primary-blue), var(--secondary-blue))', color: 'white' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h1 className="hero-title" style={{ color: 'white' }}>Join Our Mission</h1>
          <p className="hero-text" style={{ margin: '0 auto', color: 'rgba(255,255,255,0.9)' }}>Build a rewarding career while creating a tangible impact on rural empowerment and financial inclusion.</p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Sabrimala Fintech?</h2>
          </div>
          <div className="grid">
            <div className="card">
              <div className="card-icon"><Heart size={32} /></div>
              <h3 className="card-title">Impact-Driven Work</h3>
              <p>Every loan disbursed means a business saved, a family supported, and a community uplifted. Your work directly changes lives.</p>
            </div>
            <div className="card">
              <div className="card-icon"><TrendingUp size={32} /></div>
              <h3 className="card-title">Accelerated Growth</h3>
              <p>We believe in promoting from within. Fast-track your career with our rigorous training and leadership development programs.</p>
            </div>
            <div className="card">
              <div className="card-icon"><Shield size={32} /></div>
              <h3 className="card-title">Inclusive Culture</h3>
              <p>We celebrate diversity. Our workforce is as diverse as the communities we serve, fostering a culture of mutual respect and learning.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Open Positions</h2>
            <p>Find your fit and help us build the future of financial inclusion.</p>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '25px', flexWrap: 'wrap', gap: '15px' }}>
              <div>
                <h3 className="card-title" style={{ marginBottom: '5px' }}>Branch Manager</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>Bhubaneswar, Odisha • Full-Time</p>
                <p style={{ fontSize: '0.9rem' }}>Lead branch operations, drive business growth, and ensure high collection efficiency.</p>
              </div>
              <button className="btn btn-primary" onClick={() => openApplyForm('Branch Manager')}>Apply Now</button>
            </div>

            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '25px', flexWrap: 'wrap', gap: '15px' }}>
              <div>
                <h3 className="card-title" style={{ marginBottom: '5px' }}>Field Sales Executive</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>Multiple Locations • Full-Time</p>
                <p style={{ fontSize: '0.9rem' }}>Acquire new customers, build relationships with MSMEs, and perform initial credit assessments.</p>
              </div>
              <button className="btn btn-primary" onClick={() => openApplyForm('Field Sales Executive')}>Apply Now</button>
            </div>

            <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '25px', flexWrap: 'wrap', gap: '15px' }}>
              <div>
                <h3 className="card-title" style={{ marginBottom: '5px' }}>Credit Analyst</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '10px' }}>Corporate Office • Full-Time</p>
                <p style={{ fontSize: '0.9rem' }}>Analyze financial data, assess credit risk, and underwrite loan applications for MSMEs.</p>
              </div>
              <button className="btn btn-primary" onClick={() => openApplyForm('Credit Analyst')}>Apply Now</button>
            </div>
          </div>
          
          {/* Application Form */}
          {(activeJob || status.message) && (
            <div id="apply-section" style={{ marginTop: '60px', padding: '40px', background: 'var(--surface-color)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}>
              <h3 style={{ marginBottom: '20px' }}>Apply for Position: {formData.position || 'General Application'}</h3>
              
              {status.message && (
                <div className={`alert alert-${status.type === 'success' ? 'success' : 'danger'}`}>
                  {status.message}
                </div>
              )}

              {activeJob && (
                <form onSubmit={handleSubmit}>
                  <div className="form-group" style={{ display: 'grid', gridTemplateColumns: 'var(--grid-cols-2, 1fr 1fr)', gap: '20px' }}>
                    <div>
                      <label htmlFor="name">Full Name</label>
                      <input type="text" id="name" className="form-control" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div>
                      <label htmlFor="email">Email Address</label>
                      <input type="email" id="email" className="form-control" value={formData.email} onChange={handleChange} required />
                    </div>
                  </div>
                  <div className="form-group" style={{ display: 'grid', gridTemplateColumns: 'var(--grid-cols-2, 1fr 1fr)', gap: '20px', marginTop: '20px' }}>
                    <div>
                      <label htmlFor="phone">Phone Number</label>
                      <input type="tel" id="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
                    </div>
                    <div>
                      <label htmlFor="position">Position</label>
                      <input type="text" id="position" className="form-control" value={formData.position} disabled />
                    </div>
                  </div>
                  <div className="form-group" style={{ marginTop: '20px' }}>
                    <label htmlFor="message">Brief Pitch / Cover Note</label>
                    <textarea id="message" rows="4" className="form-control" placeholder="Tell us why you'd be a great fit..." value={formData.message} onChange={handleChange}></textarea>
                  </div>
                  <div style={{ display: 'flex', gap: '15px', marginTop: '25px' }}>
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                      {submitting ? 'Submitting...' : 'Submit Application'}
                    </button>
                    <button type="button" className="btn btn-outline" onClick={() => setActiveJob(null)}>Cancel</button>
                  </div>
                </form>
              )}
            </div>
          )}

          <div style={{ marginTop: '40px', textAlign: 'center', padding: '30px', background: 'rgba(37, 99, 235, 0.05)', borderRadius: 'var(--radius-lg)' }}>
            <h3>Don't see a fit?</h3>
            <p style={{ margin: '15px 0' }}>We are always looking for talented individuals. Send your resume to <a href="mailto:hr@sabrimalafintech.com" style={{ color: 'var(--secondary-blue)', fontWeight: 600 }}>hr@sabrimalafintech.com</a></p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Careers;
