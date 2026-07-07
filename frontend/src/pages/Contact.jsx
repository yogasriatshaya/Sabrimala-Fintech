import React, { useState } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id || e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', message: '' });

    fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    })
      .then(res => {
        if (!res.ok) throw new Error('Failed to send message');
        return res.json();
      })
      .then(data => {
        setStatus({ type: 'success', message: 'Inquiry submitted successfully! Our representative will call you back shortly.' });
        setFormData({ name: '', phone: '', subject: '', message: '' });
        setSubmitting(false);
      })
      .catch(err => {
        setStatus({ type: 'error', message: err.message || 'Something went wrong. Please try again.' });
        setSubmitting(false);
      });
  };

  return (
    <div>
      <section className="section section-light" style={{ paddingBottom: '40px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '20px' }}>
            <h1 className="section-title">Get in Touch</h1>
            <p>Have questions about our loan products or want to partner with us? We'd love to hear from you.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          
          {/* Contact Info */}
          <div>
            <h2 style={{ marginBottom: '30px', color: 'var(--primary-blue)' }}>Corporate Office</h2>
            
            <div className="contact-info-card">
              <div className="contact-info-icon"><MapPin size={24} /></div>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>Headquarters</h4>
                <p style={{ color: 'var(--text-muted)' }}>
                  Plot No - 21/361, 3rd Floor,<br />
                  Naugaon Square, Nuagaon Road,<br />
                  Behind Indian Oil Petrol Pump, Lingipur,<br />
                  Bhubaneswar, Odisha - 751002
                </p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon"><Phone size={24} /></div>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>Call Us</h4>
                <p style={{ color: 'var(--text-muted)' }}>0674-2303999<br />0674-3137080</p>
              </div>
            </div>

            <div className="contact-info-card">
              <div className="contact-info-icon"><Mail size={24} /></div>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '5px' }}>Email Us</h4>
                <p style={{ color: 'var(--text-muted)' }}>contact@sabrimalafintech.com<br />sabrimalafpl@gmail.com</p>
              </div>
            </div>

            {/* Google Map Embed */}
            <div style={{ marginTop: '30px' }}>
              <iframe 
                title="Sabrimala Fintech Corporate Office Map"
                src="https://maps.google.com/maps?q=Plot%20No%2021/361,%20Lingipur,%20Bhubaneswar,%20Odisha%20751002&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="220" 
                style={{ border: 0, borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }} 
                allowFullScreen="" 
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form">
            <h3 style={{ marginBottom: '25px' }}>Send a Message</h3>
            
            {status.message && (
              <div className={`alert alert-${status.type === 'success' ? 'success' : 'danger'}`}>
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input 
                  type="text" 
                  id="name" 
                  className="form-control" 
                  placeholder="John Doe" 
                  value={formData.name} 
                  onChange={handleChange} 
                  required 
                />
              </div>
              
              <div className="form-group" style={{ marginTop: '15px' }}>
                <label htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="form-control" 
                  placeholder="+91 XXXXXXXXXX" 
                  value={formData.phone} 
                  onChange={handleChange} 
                  required 
                />
              </div>

              <div className="form-group" style={{ marginTop: '15px' }}>
                <label htmlFor="subject">Inquiry Type</label>
                <select 
                  id="subject" 
                  className="form-control" 
                  value={formData.subject} 
                  onChange={handleChange} 
                  required
                >
                  <option value="">Select an option...</option>
                  <option value="loan">Loan Inquiry</option>
                  <option value="partner">Partnership</option>
                  <option value="investor">Investor Relations</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div className="form-group" style={{ marginTop: '15px' }}>
                <label htmlFor="message">Message</label>
                <textarea 
                  id="message" 
                  rows="4" 
                  className="form-control" 
                  placeholder="How can we help you?" 
                  value={formData.message} 
                  onChange={handleChange} 
                  required
                ></textarea>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '25px' }}
                disabled={submitting}
              >
                {submitting ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}

export default Contact;
