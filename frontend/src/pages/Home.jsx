import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Store, Users, Factory, ArrowRight, Quote, Coins } from 'lucide-react';
import { motion } from 'framer-motion';

function Home() {
  const [loanAmount, setLoanAmount] = useState(18000);
  const [loanTerm, setLoanTerm] = useState(36);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    revenue: '',
    businessType: 'Micro Enterprise'
  });

  const apr = 10.6;
  const monthlyRate = (apr / 100) / 12;
  const estPayment = loanAmount > 0
    ? (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -loanTerm))
    : 0;

  // Dynamic graph calculation
  const scale = 0.4 + (loanAmount / 50000) * 0.8;
  const p1y = 100 - 20 * scale;
  const p2y = 100 - 10 * scale;
  const p3y = 100 - 45 * scale;
  const p4y = 100 - 35 * scale;
  const p5y = 100 - 65 * scale;
  const p6y = 100 - 60 * scale;
  const goldY = 100 - 75 * scale;

  const pathA = `M 10 70 L 70 ${p1y} L 120 ${p2y} L 180 ${p3y} L 230 ${p4y} L 300 ${p5y} L 355 ${goldY}`;

  return (
    <div>
      {/* Hero Section */}
      <section className="hero" style={{ background: 'var(--bg-color)', padding: '40px 0', minHeight: 'calc(100vh - 80px)', display: 'flex', alignItems: 'center' }}>
        <div className="container hero-container" style={{ display: 'grid', gridTemplateColumns: 'var(--grid-cols-2, 1fr 1fr)', gap: '60px', alignItems: 'center' }}>

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ paddingRight: '20px' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '30px' }}>
              <div style={{ width: '30px', height: '1px', backgroundColor: 'var(--accent-gold)' }}></div>
              <span style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '2px', fontWeight: '600', textTransform: 'uppercase' }}>Personal & Business Lending</span>
            </div>

            <h1 style={{ fontSize: '2.8rem', color: 'var(--text-main)', marginBottom: '25px', lineHeight: '1.05', letterSpacing: '-0.02em' }}>
              Borrowing you can <br />
              <span style={{ fontStyle: 'italic', color: 'var(--accent-gold)' }}>actually</span> read.
            </h1>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '25px', lineHeight: '1.6', maxWidth: '450px' }}>
              Sabrimala Fintech lays out every rate, fee, and payment before you sign — in plain numbers, not fine print. Then it gets funds to your account in as little as one business day.
            </p>

            <div style={{ display: 'flex', gap: '15px', marginBottom: '35px' }}>
              <a href="#calculator" className="btn btn-primary" style={{ padding: '12px 24px', fontSize: '0.9rem', textDecoration: 'none', borderRadius: '9999px', backgroundColor: '#111827', color: 'white', fontWeight: '500' }}>Calculate your rate</a>
              <a href="#how" className="btn btn-outline" style={{ padding: '12px 24px', fontSize: '0.9rem', textDecoration: 'none', borderRadius: '9999px', border: '1px solid #E5E7EB', backgroundColor: 'white', color: '#111827', fontWeight: '500' }}>See how it works</a>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'var(--grid-cols-2, 1fr 1fr)', gap: '20px', color: '#6B7280', fontSize: '0.75rem', fontFamily: 'monospace' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--primary-green)' }}></div>
                Soft check, no score impact
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--primary-green)' }}></div>
                Bank-level encryption
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--primary-green)' }}></div>
                No prepayment penalty
              </div>
            </div>

            <div className="hero-illustration-container">
              <img
                src="/images/hero_illustration.png"
                alt="Man working on laptop"
                className="hero-illustration-img"
              />
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                style={{ flex: 1 }}
              >
                <svg width="100%" height="90" viewBox="0 0 400 90" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
                  <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{
                      pathLength: 1,
                      d: pathA
                    }}
                    transition={{
                      pathLength: { duration: 1.5, ease: "easeInOut", delay: 0.8 },
                      d: { type: "spring", stiffness: 60, damping: 15 }
                    }}
                    stroke="#33705C"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <motion.circle
                    cx="70"
                    r="4" fill="#33705C" opacity="0.5"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: 1,
                      opacity: 0.5,
                      cy: p1y
                    }}
                    transition={{
                      scale: { duration: 0.4, delay: 1.1 },
                      cy: { type: "spring", stiffness: 60, damping: 15 }
                    }}
                  />
                  <motion.circle
                    cx="180"
                    r="4" fill="#33705C" opacity="0.8"
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{
                      scale: 1,
                      opacity: 0.8,
                      cy: p3y
                    }}
                    transition={{
                      scale: { duration: 0.4, delay: 1.6 },
                      cy: { type: "spring", stiffness: 60, damping: 15 }
                    }}
                  />
                  <motion.circle
                    cx="355"
                    r="6" fill="var(--accent-gold)"
                    initial={{ scale: 0 }}
                    animate={{
                      scale: 1,
                      cy: goldY
                    }}
                    transition={{
                      scale: { type: "spring", stiffness: 200, delay: 2.3 },
                      cy: { type: "spring", stiffness: 60, damping: 15 }
                    }}
                  />
                  <motion.text
                    x="350"
                    y={goldY - 15}
                    textAnchor="end"
                    fill="var(--text-main)"
                    fontSize="12"
                    fontWeight="700"
                    animate={{ y: goldY - 15 }}
                    transition={{ type: "spring", stiffness: 60, damping: 15 }}
                  >
                    ${loanAmount.toLocaleString()}
                  </motion.text>
                </svg>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            id="calculator"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            style={{ position: 'relative', maxWidth: '420px', marginLeft: 'auto' }}
          >
            {/* The Badge */}
            <div style={{ position: 'absolute', top: '-12px', left: '20px', background: '#111827', color: 'white', fontSize: '0.75rem', letterSpacing: '1px', padding: '8px 14px', borderRadius: '4px', zIndex: 2, fontWeight: '600', fontFamily: 'monospace' }}>
              RATE ESTIMATE
            </div>

            {/* The Card */}
            <div style={{
              background: 'white',
              borderRadius: '24px',
              padding: '25px 25px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.04)',
              border: '1px solid rgba(0,0,0,0.08)',
              position: 'relative',
              zIndex: 1
            }}>
              <div style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ color: '#374151', fontSize: '0.95rem' }}>Loan amount</span>
                  <span style={{ fontWeight: '600', fontSize: '1.1rem', fontFamily: 'monospace' }}>${loanAmount.toLocaleString()}</span>
                </div>
                <div style={{ borderBottom: '1px solid #E5E7EB', margin: '10px 0' }}></div>
                <input
                  type="range"
                  min="1000"
                  max="50000"
                  step="500"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  className="custom-rate-slider"
                />
              </div>

              <div style={{ marginBottom: '12px', paddingBottom: '12px', borderBottom: '1px solid #111827' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ color: '#374151', fontSize: '0.95rem' }}>Term (months)</span>
                  <span style={{ fontWeight: '600', fontSize: '1.1rem', fontFamily: 'monospace' }}>{loanTerm}</span>
                </div>
                <div style={{ borderBottom: '1px solid #E5E7EB', margin: '10px 0' }}></div>
                <input
                  type="range"
                  min="12"
                  max="60"
                  step="12"
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number(e.target.value))}
                  className="custom-rate-slider"
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span style={{ color: '#374151', fontSize: '0.95rem' }}>Estimated APR</span>
                <span style={{ fontWeight: '600', fontSize: '1.1rem', fontFamily: 'monospace' }}>{apr}%</span>
              </div>
              <div style={{ borderBottom: '1px solid #E5E7EB', margin: '15px 0' }}></div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <span style={{ color: '#374151', fontSize: '0.95rem' }}>Est. monthly payment</span>
                <span style={{ fontWeight: '700', fontSize: '2.2rem', color: 'var(--accent-gold)' }}>${Math.round(estPayment)}</span>
              </div>

              <p style={{ fontSize: '0.75rem', color: '#9CA3AF', lineHeight: '1.4', margin: '0 0 20px' }}>
                Estimate only, for illustration. Your actual rate depends on creditworthiness and is shown before you accept any offer. Checking your rate never affects your credit score.
              </p>

              <button
                onClick={() => setIsModalOpen(true)}
                style={{
                  width: '100%',
                  backgroundColor: '#111827',
                  color: 'white',
                  border: 'none',
                  padding: '14px',
                  borderRadius: '9999px',
                  fontSize: '1rem',
                  fontWeight: '500',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s',
                  boxShadow: '0 4px 12px rgba(17, 24, 39, 0.15)'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#1f2937'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#111827'}
              >
                Check my rate — it's free
              </button>
            </div>

            {/* Decorative Gold Coin */}
            <div style={{
              position: 'absolute', top: '-25px', right: '35px',
              width: '56px', height: '56px',
              background: 'var(--accent-gold)',
              borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontSize: '1.4rem',
              boxShadow: '0 4px 10px rgba(181, 141, 61, 0.4)',
              zIndex: 2
            }}>
              $
            </div>

            <div style={{
              position: 'absolute', top: '-35px', right: '25px',
              width: '76px', height: '76px',
              border: '1px dashed #D1D5DB',
              borderRadius: '50%',
              zIndex: 0
            }}></div>

            {/* Decorative % Badge */}
            <div style={{
              position: 'absolute', bottom: '10px', left: '-15px',
              width: '36px', height: '36px',
              background: 'white',
              borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--primary-green)', fontWeight: 'bold', fontSize: '0.9rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
              border: '1px solid #E5E7EB',
              zIndex: 3,
              transform: 'rotate(-5deg)'
            }}>
              %
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container stats-grid">
          {[
            { num: "50K+", label: "Lives Impacted" },
            { num: "₹100Cr+", label: "Loans Disbursed" },
            { num: "15+", label: "Branches" },
            { num: "85%", label: "Women Entrepreneurs" }
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="stat-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="stat-number">{stat.num}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>
      {/* What We Offer Section - Redesigned */}
      <section className="section" style={{ backgroundColor: 'white', padding: '80px 0' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>

          <div style={{ marginBottom: '50px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '30px' }}>
            <div style={{ maxWidth: '600px' }}>
              <div style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: '600', marginBottom: '15px' }}>
                &mdash; WHAT WE OFFER
              </div>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.8rem', color: 'var(--text-main)', letterSpacing: '-0.02em', margin: 0, lineHeight: '1.1' }}>
                Financial solutions designed for you.
              </h2>
            </div>
            <p style={{ color: '#4b5563', fontSize: '0.95rem', margin: 0, maxWidth: '400px', lineHeight: '1.6' }}>
              Tailored loan products to meet the unique needs of businesses at every stage of their journey.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1px', backgroundColor: 'rgba(0,0,0,0.05)', border: '1px solid rgba(0,0,0,0.05)' }}>

            {/* Card 1 */}
            <div style={{ backgroundColor: 'white', padding: '35px 30px', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '12px' }}>Micro Enterprise</h3>
              <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.9rem', marginBottom: '25px', flexGrow: 1 }}>
                Quick capital injection for small shop owners and independent traders to scale operations.
              </p>
              <a href="/products" style={{ color: 'var(--text-main)', fontWeight: '600', fontSize: '0.8rem', textDecoration: 'none', borderBottom: '1px solid var(--text-main)', paddingBottom: '4px', alignSelf: 'flex-start' }}>
                Learn more
              </a>
            </div>

            {/* Card 2 */}
            <div style={{ backgroundColor: 'white', padding: '35px 30px', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '12px' }}>Women Entrepreneur</h3>
              <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.9rem', marginBottom: '25px', flexGrow: 1 }}>
                Specialized credit lines with competitive rates to empower women-led businesses.
              </p>
              <a href="/products" style={{ color: 'var(--text-main)', fontWeight: '600', fontSize: '0.8rem', textDecoration: 'none', borderBottom: '1px solid var(--text-main)', paddingBottom: '4px', alignSelf: 'flex-start' }}>
                Learn more
              </a>
            </div>

            {/* Card 3 */}
            <div style={{ backgroundColor: 'white', padding: '35px 30px', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '12px' }}>MSME Growth</h3>
              <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.9rem', marginBottom: '25px', flexGrow: 1 }}>
                Substantial financing for machinery, infrastructure, and working capital needs.
              </p>
              <a href="/products" style={{ color: 'var(--text-main)', fontWeight: '600', fontSize: '0.8rem', textDecoration: 'none', borderBottom: '1px solid var(--text-main)', paddingBottom: '4px', alignSelf: 'flex-start' }}>
                Learn more
              </a>
            </div>

            {/* Card 4 */}
            <div style={{ backgroundColor: 'white', padding: '35px 30px', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '12px' }}>Gold Loans</h3>
              <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.9rem', marginBottom: '25px', flexGrow: 1 }}>
                Instant liquidity against your gold ornaments with minimal paperwork and competitive interest rates.
              </p>
              <a href="/products" style={{ color: 'var(--text-main)', fontWeight: '600', fontSize: '0.8rem', textDecoration: 'none', borderBottom: '1px solid var(--text-main)', paddingBottom: '4px', alignSelf: 'flex-start' }}>
                Learn more
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* How it works Section */}
      <section id="how" style={{ backgroundColor: 'var(--bg-color)', padding: '70px 0', borderTop: '1px solid rgba(0,0,0,0.05)' }}>
        <div className="container" style={{ maxWidth: '1000px' }}>

          <div style={{ marginBottom: '40px' }}>
            <div style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: '600', marginBottom: '15px' }}>
              &mdash; HOW IT WORKS
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.8rem', color: 'var(--text-main)', letterSpacing: '-0.02em', margin: 0 }}>
              Four entries, start to funded.
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ height: '1px', backgroundColor: 'rgba(0,0,0,0.1)', width: '100%' }}></div>

            {/* Entry 01 */}
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 120px', gap: '20px', padding: '30px 0', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
              <div style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '600', fontFamily: 'monospace' }}>
                ENTRY 01
              </div>
              <div style={{ maxWidth: '550px' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', marginBottom: '8px', color: 'var(--text-main)' }}>Apply</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.95rem', margin: 0 }}>
                  Tell us the amount and purpose. No documents required to see your estimate.
                </p>
              </div>
              <div style={{ textAlign: 'right', fontFamily: 'monospace', fontSize: '0.8rem', color: '#4b5563' }}>
                Day 0 - ~5 min
              </div>
            </div>

            {/* Entry 02 */}
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 120px', gap: '20px', padding: '30px 0', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
              <div style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '600', fontFamily: 'monospace' }}>
                ENTRY 02
              </div>
              <div style={{ maxWidth: '550px' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', marginBottom: '8px', color: 'var(--text-main)' }}>Get your rate</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.95rem', margin: 0 }}>
                  A soft credit check returns your personalized APR, term options, and full cost breakdown.
                </p>
              </div>
              <div style={{ textAlign: 'right', fontFamily: 'monospace', fontSize: '0.8rem', color: '#4b5563' }}>
                Instantly
              </div>
            </div>

            {/* Entry 03 */}
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 120px', gap: '20px', padding: '30px 0', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
              <div style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '600', fontFamily: 'monospace' }}>
                ENTRY 03
              </div>
              <div style={{ maxWidth: '550px' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', marginBottom: '8px', color: 'var(--text-main)' }}>Verify</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.95rem', margin: 0 }}>
                  Confirm income and identity. Most applicants upload documents directly from their bank.
                </p>
              </div>
              <div style={{ textAlign: 'right', fontFamily: 'monospace', fontSize: '0.8rem', color: '#4b5563' }}>
                Day 0-1
              </div>
            </div>

            {/* Entry 04 */}
            <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr 120px', gap: '20px', padding: '30px 0', borderBottom: '1px solid rgba(0,0,0,0.1)' }}>
              <div style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '1px', fontWeight: '600', fontFamily: 'monospace' }}>
                ENTRY 04
              </div>
              <div style={{ maxWidth: '550px' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', marginBottom: '8px', color: 'var(--text-main)' }}>Get funded</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.95rem', margin: 0 }}>
                  Accept your offer and funds are sent to your account, no branch visit needed.
                </p>
              </div>
              <div style={{ textAlign: 'right', fontFamily: 'monospace', fontSize: '0.8rem', color: '#4b5563' }}>
                Day 1-2
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Eligibility Section */}
      <section id="eligibility" style={{ padding: '100px 0', backgroundColor: 'white', position: 'relative', borderTop: '1px solid rgba(0,0,0,0.08)', borderBottom: '1px solid rgba(0,0,0,0.08)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 25px', display: 'grid', gridTemplateColumns: 'var(--grid-cols-1-340, 1fr 340px)', gap: '80px', alignItems: 'center' }}>
          <div>
            <div style={{ color: 'var(--accent-gold)', fontSize: '0.85rem', letterSpacing: '2px', fontWeight: '600', textTransform: 'uppercase', marginBottom: '20px' }}>
              &mdash; ELIGIBILITY
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', marginBottom: '35px', color: 'var(--text-main)', lineHeight: '1.2' }}>
              If this sounds like you, you're likely eligible.
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                "620+ credit score, or strong recent payment history",
                "Steady income, employed or self-employed",
                "18 or older, with a checking account",
                "U.S. resident in an eligible state"
              ].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px', color: '#4b5563', fontSize: '0.9rem' }}>
                  <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--primary-green)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <svg width="12" height="12" viewBox="0 0 12 12"><path d="M2 6l3 3 5-6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ backgroundColor: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 20px 40px rgba(0,0,0,0.06)', border: '1px solid rgba(0,0,0,0.05)', position: 'relative' }}>
            <motion.svg
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ position: 'absolute', top: '-20px', right: '20px', width: '46px', height: '46px' }}
              viewBox="0 0 46 46" fill="none"
            >
              <circle cx="23" cy="23" r="20" fill="#e4efec" />
              <path d="M15 23l5 5 11-11" stroke="#1f6f5c" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
            <div style={{ color: 'var(--accent-gold)', fontSize: '0.75rem', letterSpacing: '2px', fontWeight: '600', textTransform: 'uppercase', marginBottom: '15px' }}>
              &mdash; PREQUALIFY
            </div>
            <p style={{ color: '#4b5563', fontSize: '0.95rem', margin: '0 0 25px', lineHeight: '1.5' }}>
              Checking takes about a minute and uses a soft inquiry only.
            </p>
            <div style={{ fontSize: '3.2rem', color: 'var(--primary-green)', fontWeight: '400', fontFamily: 'var(--font-serif)', lineHeight: '1', marginBottom: '15px' }}>
              92%
            </div>
            <p style={{ fontSize: '0.85rem', color: '#6b7280', margin: '0 0 35px', lineHeight: '1.6' }}>
              of applicants with a 700+ score prequalify for a rate the same day.
            </p>
            <a href="#calculator" style={{ display: 'block', textAlign: 'center', backgroundColor: '#c69c6d', color: 'white', padding: '12px', borderRadius: '9999px', textDecoration: 'none', fontWeight: '500', transition: 'background 0.2s', fontSize: '0.9rem' }}>
              Check my eligibility
            </a>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section id="benefits" style={{ padding: '70px 0', backgroundColor: 'var(--bg-color)', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
        <div className="container" style={{ maxWidth: '1100px' }}>
          <div style={{ marginBottom: '40px' }}>
            <div style={{ color: 'var(--accent-gold)', fontSize: '0.8rem', letterSpacing: '2px', fontWeight: '600', textTransform: 'uppercase', marginBottom: '15px' }}>
              &mdash; BENEFITS
            </div>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.5rem', color: 'var(--text-main)', lineHeight: '1.1', maxWidth: '600px', margin: 0 }}>
              Built around the fine print people usually skip.
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'var(--grid-cols-2, repeat(2, 1fr))', gap: '35px 50px' }}>
            {/* Benefit 1 */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', border: '1px solid #e5e7eb', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--accent-gold)' }}>
                <svg width="16" height="16" viewBox="0 0 18 18"><path d="M9 2v14M3 6l6-4 6 4" stroke="currentColor" strokeWidth="1.3" fill="none" strokeLinecap="round" /></svg>
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', marginBottom: '6px', color: 'var(--text-main)' }}>No prepayment penalty</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.85rem', margin: 0 }}>Pay it off early and keep the interest you save.</p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', border: '1px solid #e5e7eb', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--accent-gold)' }}>
                <svg width="16" height="16" viewBox="0 0 18 18"><circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.3" fill="none" /></svg>
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', marginBottom: '6px', color: 'var(--text-main)' }}>Fixed, transparent APR</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.85rem', margin: 0 }}>Your rate is locked for the life of the loan — no surprise resets.</p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', border: '1px solid #e5e7eb', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--accent-gold)' }}>
                <svg width="16" height="16" viewBox="0 0 18 18"><rect x="2" y="4" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" fill="none" /></svg>
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', marginBottom: '6px', color: 'var(--text-main)' }}>Soft check to start</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.85rem', margin: 0 }}>See your rate without any impact to your credit score.</p>
              </div>
            </div>

            {/* Benefit 4 */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', border: '1px solid #e5e7eb', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--accent-gold)' }}>
                <svg width="16" height="16" viewBox="0 0 18 18"><path d="M9 2l6 3v4c0 4-2.5 6.5-6 7-3.5-.5-6-3-6-7V5l6-3z" stroke="currentColor" strokeWidth="1.3" fill="none" /></svg>
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', marginBottom: '6px', color: 'var(--text-main)' }}>Bank-level security</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.85rem', margin: 0 }}>256-bit encryption on every application and payment.</p>
              </div>
            </div>

            {/* Benefit 5 */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', border: '1px solid #e5e7eb', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--accent-gold)' }}>
                <svg width="16" height="16" viewBox="0 0 18 18"><path d="M3 14V4M9 14V7M15 14V2" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', marginBottom: '6px', color: 'var(--text-main)' }}>Fast funding</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.85rem', margin: 0 }}>Most funds arrive the next business day after acceptance.</p>
              </div>
            </div>

            {/* Benefit 6 */}
            <div style={{ display: 'flex', gap: '15px' }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '10px', border: '1px solid #e5e7eb', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: 'var(--accent-gold)' }}>
                <svg width="16" height="16" viewBox="0 0 18 18"><path d="M9 16s-6-4-6-8.5A3.5 3.5 0 019 5a3.5 3.5 0 016 2.5C15 12 9 16 9 16z" stroke="currentColor" strokeWidth="1.3" fill="none" /></svg>
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.05rem', marginBottom: '6px', color: 'var(--text-main)' }}>Real support</h3>
                <p style={{ color: '#4b5563', lineHeight: '1.6', fontSize: '0.85rem', margin: 0 }}>Reach a person by phone or chat, not just a bot.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rate Estimator Application Modal */}
      {isModalOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000,
          backdropFilter: 'blur(4px)',
          padding: '20px'
        }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              backgroundColor: 'white',
              borderRadius: '20px',
              width: '100%',
              maxWidth: '500px',
              padding: '40px',
              boxShadow: '0 20px 50px rgba(0,0,0,0.15)',
              position: 'relative',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => { setIsModalOpen(false); setIsSubmitted(false); }}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                border: 'none',
                background: 'none',
                cursor: 'pointer',
                color: '#9CA3AF'
              }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            {!isSubmitted ? (
              <form onSubmit={(e) => { e.preventDefault(); setIsSubmitted(true); }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                  Check My Rate
                </h3>
                <p style={{ color: '#6b7280', fontSize: '0.9rem', marginBottom: '25px' }}>
                  You are checking the rate for a <strong style={{ color: 'var(--text-main)' }}>${loanAmount.toLocaleString()}</strong> loan over <strong style={{ color: 'var(--text-main)' }}>{loanTerm} months</strong>.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '30px' }}>
                  <div>
                    <label style={{ display: 'block', color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Rajesh Kumar"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{
                        width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #E5E7EB', fontSize: '0.95rem', outline: 'none', fontFamily: 'inherit'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g., 9876543210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                      style={{
                        width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #E5E7EB', fontSize: '0.95rem', outline: 'none', fontFamily: 'inherit'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>
                      Monthly Revenue (₹)
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="e.g., 50000"
                      value={formData.revenue}
                      onChange={(e) => setFormData({ ...formData, revenue: e.target.value })}
                      style={{
                        width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #E5E7EB', fontSize: '0.95rem', outline: 'none', fontFamily: 'inherit'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', color: 'var(--text-main)', fontSize: '0.85rem', fontWeight: '600', marginBottom: '8px' }}>
                      Business Type
                    </label>
                    <select
                      value={formData.businessType}
                      onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                      style={{
                        width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #E5E7EB', fontSize: '0.95rem', outline: 'none', backgroundColor: 'white', fontFamily: 'inherit'
                      }}
                    >
                      <option value="Micro Enterprise">Micro Enterprise / Shop</option>
                      <option value="Women Entrepreneur">Women Entrepreneurship</option>
                      <option value="MSME Growth">MSME / Small Business</option>
                      <option value="Other">Other Business</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  style={{
                    width: '100%',
                    backgroundColor: '#111827',
                    color: 'white',
                    border: 'none',
                    padding: '14px',
                    borderRadius: '9999px',
                    fontSize: '1rem',
                    fontWeight: '500',
                    cursor: 'pointer'
                  }}
                >
                  Submit & Check My Rate
                </button>
              </form>
            ) : (
              <div style={{ textAlign: 'center', padding: '10px 0' }}>
                <div style={{
                  width: '64px', height: '64px', borderRadius: '50%', backgroundColor: '#DCFCE7', color: '#16A34A',
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px'
                }}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>

                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                  Congratulations!
                </h3>
                <p style={{ color: '#4b5563', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '30px' }}>
                  Hi <strong>{formData.name}</strong>, you have pre-qualified for a <strong>{apr}% APR</strong> offer!
                </p>

                <div style={{ backgroundColor: '#FAF7F2', borderRadius: '12px', padding: '20px', border: '1px solid rgba(198,156,109,0.2)', marginBottom: '30px', textAlign: 'left' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.9rem' }}>
                    <span style={{ color: '#6b7280' }}>Loan Amount:</span>
                    <strong style={{ color: 'var(--text-main)' }}>${loanAmount.toLocaleString()}</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.9rem' }}>
                    <span style={{ color: '#6b7280' }}>Loan Term:</span>
                    <strong style={{ color: 'var(--text-main)' }}>{loanTerm} Months</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                    <span style={{ color: '#6b7280' }}>Est. Monthly Payment:</span>
                    <strong style={{ color: 'var(--primary-green)', fontSize: '1.1rem' }}>${Math.round(estPayment)}/mo</strong>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <Link
                    to="/dashboard"
                    onClick={() => {
                      // Pre-fill user data in localstorage for testing
                      localStorage.setItem('user', JSON.stringify({
                        name: formData.name,
                        phone: formData.phone,
                        avatar: formData.name.split(' ').map(n => n[0]).join('').toUpperCase()
                      }));
                      window.location.reload(); // Refresh to update App.jsx state
                    }}
                    style={{
                      display: 'block', textAlign: 'center', backgroundColor: '#c69c6d', color: 'white', padding: '14px', borderRadius: '9999px',
                      textDecoration: 'none', fontWeight: '500', boxShadow: '0 4px 12px rgba(198,156,109,0.2)'
                    }}
                  >
                    Accept Offer & View Portal
                  </Link>
                  <button
                    onClick={() => { setIsModalOpen(false); setIsSubmitted(false); }}
                    style={{
                      background: 'none', border: 'none', color: '#6b7280', fontSize: '0.9rem', cursor: 'pointer', padding: '8px'
                    }}
                  >
                    Close Window
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}

    </div>
  );
}

export default Home;
