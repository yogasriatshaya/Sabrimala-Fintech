import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

function Login({ onLogin }) {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone || !password) {
      setError('Please fill in all fields');
      return;
    }
    
    // Simulate login for demo purposes
    // Any credentials work, but we will store a mock user name
    const mockUser = {
      name: 'Rajesh Kumar',
      phone: phone,
      avatar: 'RK'
    };
    
    localStorage.setItem('user', JSON.stringify(mockUser));
    if (onLogin) onLogin(mockUser);
    
    navigate('/dashboard');
  };

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 80px)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      backgroundColor: 'var(--bg-color)',
      padding: '40px 20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background blobs for premium aesthetic */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '-10%',
        width: '50vw',
        height: '50vw',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(198,156,109,0.05) 0%, rgba(255,255,255,0) 70%)',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        right: '-10%',
        width: '50vw',
        height: '50vw',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(31,111,92,0.03) 0%, rgba(255,255,255,0) 70%)',
        zIndex: 0
      }} />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ 
          backgroundColor: 'white', 
          borderRadius: '20px', 
          padding: '40px', 
          width: '100%', 
          maxWidth: '440px', 
          boxShadow: '0 20px 50px rgba(0,0,0,0.08)',
          border: '1px solid rgba(0,0,0,0.05)',
          zIndex: 1
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '35px' }}>
          <div style={{ 
            display: 'inline-flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            width: '60px', 
            height: '60px', 
            borderRadius: '16px', 
            backgroundColor: '#FAF7F2',
            border: '1px solid rgba(198,156,109,0.2)',
            color: 'var(--accent-gold)',
            marginBottom: '20px'
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: 'var(--text-main)', marginBottom: '8px' }}>
            Welcome Back
          </h2>
          <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>
            Access your Sabrimala Fintech portal
          </p>
        </div>

        {error && (
          <div style={{ 
            backgroundColor: '#FEF2F2', 
            color: '#DC2626', 
            padding: '12px 16px', 
            borderRadius: '8px', 
            fontSize: '0.85rem', 
            marginBottom: '20px',
            border: '1px solid #FEE2E2',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <label style={{ display: 'block', color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>
              Registered Mobile Number
            </label>
            <input 
              type="tel" 
              placeholder="Enter 10-digit number"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
              style={{
                width: '100%',
                padding: '14px 16px',
                borderRadius: '10px',
                border: '1px solid #E5E7EB',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'border-color 0.2s',
                fontFamily: 'inherit'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--accent-gold)'}
              onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
            />
          </div>

          <div>
            <label style={{ display: 'block', color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>
              Password / Pin
            </label>
            <input 
              type="password" 
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: '100%',
                padding: '14px 16px',
                borderRadius: '10px',
                border: '1px solid #E5E7EB',
                fontSize: '0.95rem',
                outline: 'none',
                transition: 'border-color 0.2s',
                fontFamily: 'inherit'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--accent-gold)'}
              onBlur={(e) => e.target.style.borderColor = '#E5E7EB'}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', marginTop: '-5px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6b7280', cursor: 'pointer' }}>
              <input type="checkbox" style={{ accentColor: 'var(--accent-gold)' }} />
              Remember me
            </label>
            <a href="#forgot" style={{ color: 'var(--accent-gold)', textDecoration: 'none', fontWeight: '500' }}>
              Forgot password?
            </a>
          </div>

          <button 
            type="submit"
            style={{
              backgroundColor: '#111827',
              color: 'white',
              padding: '14px',
              borderRadius: '9999px',
              border: 'none',
              fontSize: '1rem',
              fontWeight: '500',
              cursor: 'pointer',
              marginTop: '10px',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#1f2937'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#111827'}
          >
            Log In
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '30px', fontSize: '0.85rem', color: '#6b7280' }}>
          Don't have an active loan?{' '}
          <a href="/products" style={{ color: 'var(--accent-gold)', textDecoration: 'none', fontWeight: '600' }}>
            Check your rate now
          </a>
        </div>
      </motion.div>
    </div>
  );
}

export default Login;
