import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

function Dashboard({ user, onLogout }) {
  const navigate = useNavigate();

  // If user is not logged in, redirect them back to login (fallback)
  React.useEffect(() => {
    if (!user) {
      const storedUser = localStorage.getItem('user');
      if (!storedUser) {
        navigate('/login');
      }
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogoutClick = () => {
    localStorage.removeItem('user');
    if (onLogout) onLogout();
    navigate('/');
  };

  // Mock loan metrics
  const activeLoan = {
    type: 'Micro Enterprise Loan',
    loanId: 'SF-2026-8801',
    amountDisbursed: 25000,
    amountRepaid: 15000,
    amountRemaining: 10000,
    interestRate: '12.5% p.a.',
    nextDueDate: 'July 15, 2026',
    nextDueAmount: 1500,
    repaymentProgress: 60 // 60%
  };

  const transactions = [
    { date: 'June 15, 2026', id: 'TXN-90291', type: 'Monthly EMI', amount: 1500, status: 'Success' },
    { date: 'May 15, 2026', id: 'TXN-87611', type: 'Monthly EMI', amount: 1500, status: 'Success' },
    { date: 'April 15, 2026', id: 'TXN-85422', type: 'Monthly EMI', amount: 1500, status: 'Success' },
    { date: 'March 15, 2026', id: 'TXN-83199', type: 'Monthly EMI', amount: 1500, status: 'Success' },
    { date: 'February 15, 2026', id: 'TXN-81092', type: 'EMI Payment', amount: 1500, status: 'Success' },
  ];

  return (
    <div style={{ 
      backgroundColor: 'var(--bg-color)', 
      minHeight: 'calc(100vh - 80px)',
      padding: '40px 20px'
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        
        {/* Header Block */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '35px',
          flexWrap: 'wrap',
          gap: '20px'
        }}>
          <div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', color: 'var(--text-main)', margin: '0 0 5px' }}>
              Welcome back, {user.name}
            </h1>
            <p style={{ color: '#6b7280', margin: 0, fontSize: '0.95rem' }}>
              Here is the current status of your active financial solutions.
            </p>
          </div>
          <button 
            onClick={handleLogoutClick}
            style={{
              padding: '10px 20px',
              borderRadius: '9999px',
              border: '1px solid #E5E7EB',
              backgroundColor: 'white',
              color: 'var(--text-main)',
              fontSize: '0.9rem',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.target.style.backgroundColor = '#F9FAFB'}
            onMouseOut={(e) => e.target.style.backgroundColor = 'white'}
          >
            Log Out
          </button>
        </div>

        {/* Top level Metrics Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '25px',
          marginBottom: '40px'
        }}>
          {/* Active Loan Details */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ 
              backgroundColor: 'white', 
              borderRadius: '16px', 
              padding: '30px', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
              border: '1px solid rgba(0,0,0,0.04)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
              <div>
                <span style={{ 
                  color: 'var(--accent-gold)', 
                  fontSize: '0.75rem', 
                  letterSpacing: '1px', 
                  fontWeight: '600', 
                  textTransform: 'uppercase',
                  display: 'block',
                  marginBottom: '4px'
                }}>
                  Active Product
                </span>
                <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--text-main)', margin: 0 }}>
                  {activeLoan.type}
                </h2>
                <span style={{ fontSize: '0.8rem', color: '#9ca3af', fontFamily: 'monospace' }}>ID: {activeLoan.loanId}</span>
              </div>
              <div style={{ 
                backgroundColor: 'rgba(31,111,92,0.08)', 
                color: 'var(--primary-green)',
                padding: '4px 12px',
                borderRadius: '9999px',
                fontSize: '0.8rem',
                fontWeight: '600'
              }}>
                Active
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'var(--grid-cols-2, 1fr 1fr)', gap: '20px', marginBottom: '25px' }}>
              <div>
                <span style={{ fontSize: '0.8rem', color: '#6b7280', display: 'block', marginBottom: '4px' }}>Disbursed</span>
                <span style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-main)' }}>₹{activeLoan.amountDisbursed.toLocaleString()}</span>
              </div>
              <div>
                <span style={{ fontSize: '0.8rem', color: '#6b7280', display: 'block', marginBottom: '4px' }}>Interest Rate</span>
                <span style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-main)' }}>{activeLoan.interestRate}</span>
              </div>
            </div>

            {/* Repayment progress bar */}
            <div style={{ marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#6b7280', marginBottom: '6px' }}>
                <span>Repayment Progress</span>
                <span>{activeLoan.repaymentProgress}% Repaid</span>
              </div>
              <div style={{ width: '100%', height: '8px', backgroundColor: '#F3F4F6', borderRadius: '4px', overflow: 'hidden' }}>
                <div style={{ width: `${activeLoan.repaymentProgress}%`, height: '100%', backgroundColor: 'var(--primary-green)', borderRadius: '4px' }}></div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#9ca3af', borderTop: '1px solid #F3F4F6', paddingTop: '12px', marginTop: '15px' }}>
              <span>Repaid: ₹{activeLoan.amountRepaid.toLocaleString()}</span>
              <span>Remaining: ₹{activeLoan.amountRemaining.toLocaleString()}</span>
            </div>
          </motion.div>

          {/* Payment Card */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ 
              backgroundColor: '#FAF7F2', 
              borderRadius: '16px', 
              padding: '30px', 
              boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
              border: '1px solid rgba(198,156,109,0.15)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <span style={{ 
                color: 'var(--accent-gold)', 
                fontSize: '0.75rem', 
                letterSpacing: '1px', 
                fontWeight: '600', 
                textTransform: 'uppercase',
                display: 'block',
                marginBottom: '10px'
              }}>
                Upcoming Installment
              </span>
              
              <div style={{ marginBottom: '20px' }}>
                <span style={{ fontSize: '0.9rem', color: '#6b7280', display: 'block', marginBottom: '5px' }}>Next EMI Due Date</span>
                <span style={{ fontSize: '1.2rem', fontWeight: '600', color: 'var(--text-main)' }}>{activeLoan.nextDueDate}</span>
              </div>

              <div>
                <span style={{ fontSize: '0.9rem', color: '#6b7280', display: 'block', marginBottom: '5px' }}>EMI Amount Due</span>
                <span style={{ fontSize: '2.5rem', fontWeight: '400', fontFamily: 'var(--font-serif)', color: 'var(--primary-green)', lineHeight: '1' }}>
                  ₹{activeLoan.nextDueAmount.toLocaleString()}
                </span>
              </div>
            </div>

            <button 
              style={{
                width: '100%',
                backgroundColor: '#c69c6d',
                color: 'white',
                border: 'none',
                padding: '14px',
                borderRadius: '9999px',
                fontSize: '1rem',
                fontWeight: '500',
                cursor: 'pointer',
                marginTop: '30px',
                transition: 'background-color 0.2s',
                boxShadow: '0 4px 12px rgba(198,156,109,0.2)'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#b58b5c'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#c69c6d'}
              onClick={() => alert('Mock Payment Successful! This is a demo transaction.')}
            >
              Pay EMI Now
            </button>
          </motion.div>
        </div>

        {/* Quick Actions & Recent Transactions Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'var(--grid-cols-2-1, 2fr 1fr)', 
          gap: '30px',
          alignItems: 'start',
          flexWrap: 'wrap'
        }}>
          {/* Recent Payments */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="dashboard-card"
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', color: 'var(--text-main)', marginBottom: '20px', marginTop: 0 }}>
              Recent Transactions
            </h3>
            
            <div className="desktop-transactions-table" style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', minWidth: '560px', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #F3F4F6', color: '#6b7280' }}>
                    <th style={{ padding: '12px 10px', fontWeight: '500' }}>Date</th>
                    <th style={{ padding: '12px 10px', fontWeight: '500' }}>Txn ID</th>
                    <th style={{ padding: '12px 10px', fontWeight: '500' }}>Type</th>
                    <th style={{ padding: '12px 10px', fontWeight: '500', textAlign: 'right' }}>Amount</th>
                    <th style={{ padding: '12px 10px', fontWeight: '500', textAlign: 'right' }}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((txn, index) => (
                    <tr key={index} style={{ borderBottom: '1px solid #F9FAFB' }}>
                      <td style={{ padding: '14px 10px', color: 'var(--text-main)' }}>{txn.date}</td>
                      <td style={{ padding: '14px 10px', color: '#6b7280', fontFamily: 'monospace' }}>{txn.id}</td>
                      <td style={{ padding: '14px 10px', color: '#4b5563' }}>{txn.type}</td>
                      <td style={{ padding: '14px 10px', color: 'var(--text-main)', fontWeight: '600', textAlign: 'right' }}>₹{txn.amount.toLocaleString()}</td>
                      <td style={{ padding: '14px 10px', textAlign: 'right' }}>
                        <span style={{ 
                          color: '#16A34A', 
                          backgroundColor: '#DCFCE7', 
                          padding: '2px 8px', 
                          borderRadius: '9999px',
                          fontSize: '0.75rem',
                          fontWeight: '600'
                        }}>
                          {txn.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mobile-transactions-list">
              {transactions.map((txn, index) => (
                <div key={index} style={{ 
                  padding: '15px 0', 
                  borderBottom: '1px solid #F3F4F6', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '8px' 
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontWeight: '600', color: 'var(--text-main)', fontSize: '0.95rem' }}>{txn.type}</span>
                    <span style={{ fontWeight: '700', color: 'var(--text-main)', fontSize: '1rem' }}>₹{txn.amount.toLocaleString()}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#6b7280', fontSize: '0.8rem', fontFamily: 'monospace' }}>{txn.id}</span>
                    <span style={{ 
                      color: '#16A34A', 
                      backgroundColor: '#DCFCE7', 
                      padding: '2px 8px', 
                      borderRadius: '9999px',
                      fontSize: '0.7rem',
                      fontWeight: '600'
                    }}>
                      {txn.status}
                    </span>
                  </div>
                  <div style={{ color: '#9ca3af', fontSize: '0.75rem' }}>
                    {txn.date}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions Panel */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="dashboard-card"
            style={{ 
              display: 'flex',
              flexDirection: 'column',
              gap: '15px'
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '10px', marginTop: 0 }}>
              Quick Actions
            </h3>

            <a 
              href="#apply-topup" 
              onClick={(e) => { e.preventDefault(); alert('Top-up application mock initialized.'); }}
              style={{
                padding: '12px 16px',
                borderRadius: '10px',
                border: '1px solid #E5E7EB',
                textDecoration: 'none',
                color: 'var(--text-main)',
                fontSize: '0.9rem',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'border-color 0.2s, background-color 0.2s'
              }}
              onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--accent-gold)'; e.currentTarget.style.backgroundColor = '#FAF7F2'; }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
              Apply for Top-up
            </a>

            <a 
              href="#interest-certificate" 
              onClick={(e) => { e.preventDefault(); alert('Downloading mock Interest Certificate (PDF)...'); }}
              style={{
                padding: '12px 16px',
                borderRadius: '10px',
                border: '1px solid #E5E7EB',
                textDecoration: 'none',
                color: 'var(--text-main)',
                fontSize: '0.9rem',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'border-color 0.2s, background-color 0.2s'
              }}
              onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--accent-gold)'; e.currentTarget.style.backgroundColor = '#FAF7F2'; }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Interest Certificate
            </a>

            <a 
              href="#help" 
              onClick={(e) => { e.preventDefault(); navigate('/contact'); }}
              style={{
                padding: '12px 16px',
                borderRadius: '10px',
                border: '1px solid #E5E7EB',
                textDecoration: 'none',
                color: 'var(--text-main)',
                fontSize: '0.9rem',
                fontWeight: '500',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                transition: 'border-color 0.2s, background-color 0.2s'
              }}
              onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--accent-gold)'; e.currentTarget.style.backgroundColor = '#FAF7F2'; }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Contact Support
            </a>
          </motion.div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
