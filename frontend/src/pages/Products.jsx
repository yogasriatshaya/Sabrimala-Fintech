import React, { useState, useEffect } from 'react';
import { Store, Building, Users, Factory, Coins, CheckCircle } from 'lucide-react';

// Helper component to render dynamic icons
function ProductIcon({ name, size = 32 }) {
  switch (name) {
    case 'store': return <Store size={size} />;
    case 'building': return <Building size={size} />;
    case 'users': return <Users size={size} />;
    case 'factory': return <Factory size={size} />;
    case 'coins': return <Coins size={size} />;
    default: return <Store size={size} />;
  }
}

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null); // Active modal product

  // EMI Calculator State
  const [loanAmount, setLoanAmount] = useState(100000);
  const [interestRate, setInterestRate] = useState(12);
  const [loanTenure, setLoanTenure] = useState(12);

  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalAmount, setTotalAmount] = useState(0);

  useEffect(() => {
    fetch('/api/products')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setError(err.message);
        setLoading(false);
        // Fallback data in case server isn't running
        setProducts([
          {
            id: 1,
            title: 'Micro Enterprise Loans',
            icon: 'store',
            image: '/images/micro_loan.png',
            description: 'Designed for small shop owners, vegetable vendors, and micro-entrepreneurs. Quick disbursal with minimal documentation.',
            amountRange: '₹10,000 - ₹50,000',
            tenureRange: '6 - 12 Months',
            benefits: ['Quick Disbursal', 'No Collateral', 'Doorstep Service'],
            eligibility: [
              'Age: 18 to 60 Years',
              'Min. 1 year in current business operations',
              'Applicant must own or rent a stable business location'
            ],
            documents: [
              'Identity Proof (Aadhaar Card, Voter ID)',
              'Address Proof (Electricity Bill, Rent Agreement)',
              'Passport size photograph',
              'Recent 3 months bank statement'
            ]
          },
          {
            id: 2,
            title: 'Small Enterprise Loans',
            icon: 'building',
            image: '/images/small_loan.png',
            description: 'For growing businesses needing working capital to manage inventory, pay suppliers, or bridge cash flow gaps.',
            amountRange: '₹50,000 - ₹5 Lakhs',
            tenureRange: '12 - 36 Months',
            benefits: ['Competitive Rates', 'Flexible Repayment', 'Minimal Paperwork'],
            eligibility: [
              'Age: 21 to 65 Years',
              'Min. 2 years of business existence',
              'Stable business turnover and revenue history'
            ],
            documents: [
              'PAN Card (Business & Promoters)',
              'GST Registration Certificate',
              '6 Months Bank Statement',
              'ITR filings (previous 2 years)'
            ]
          },
          {
            id: 3,
            title: 'Women Entrepreneur Loans',
            icon: 'users',
            image: '/images/women_loan.png',
            description: 'Special schemes designed to encourage women in business with preferential interest rates and advisory support.',
            amountRange: '₹20,000 - ₹2 Lakhs',
            tenureRange: '12 - 24 Months',
            benefits: ['Lower Interest Rates', 'Skill Development Workshops', 'Financial Literacy Training'],
            eligibility: [
              'Woman entrepreneur holding >50% share in business',
              'Age: 18 to 60 Years',
              'Min. 1 year business operation'
            ],
            documents: [
              'Aadhaar & PAN card of the promoter',
              'Business ownership documents',
              'Proof of skill/certification (if applicable)',
              'Previous 3 months bank details'
            ]
          },
          {
            id: 4,
            title: 'MSME Growth Capital',
            icon: 'factory',
            image: '/images/msme_loan.png',
            description: 'Large ticket loans for machinery purchase, facility expansion, and substantial infrastructure development.',
            amountRange: 'Up to ₹25 Lakhs',
            tenureRange: '24 - 60 Months',
            benefits: ['Customized Repayment', 'Dedicated Relationship Manager', 'Fast Processing'],
            eligibility: [
              'Registered MSME with Udyam Registration',
              'Min. 3 years in business manufacturing/services',
              'Audited financial statements for last 2 years'
            ],
            documents: [
              'Udyam Registration Certificate',
              'Audited Balance Sheet & P&L Statement',
              'Proforma invoice of machinery to purchase',
              'Company PAN & GST filings'
            ]
          },
          {
            id: 5,
            title: 'Gold Loans',
            icon: 'coins',
            image: '/images/gold_loan.png',
            description: 'Instant cash against your gold ornaments. Highest per gram rate with secure storage facilities.',
            amountRange: 'Based on Gold Value',
            tenureRange: '3 - 12 Months',
            benefits: ['30-Minute Disbursal', 'Secure Vault Storage', 'Low Interest Rates'],
            eligibility: [
              'Age: 18 to 70 Years',
              'Purity of gold ornaments: 18 to 24 Carats',
              'No income proof required'
            ],
            documents: [
              'Aadhaar card for KYC verification',
              'PAN Card (required for large amounts)',
              'Passport size photograph'
            ]
          }
        ]);
      });
  }, []);

  // EMI Calculator Calculation
  useEffect(() => {
    let p = parseFloat(loanAmount);
    let r = parseFloat(interestRate);
    let t = parseFloat(loanTenure);

    let r_monthly = r / 12 / 100;
    let computedEmi = p * r_monthly * Math.pow(1 + r_monthly, t) / (Math.pow(1 + r_monthly, t) - 1);
    let computedTotalAmount = computedEmi * t;
    let computedTotalInterest = computedTotalAmount - p;

    setEmi(Math.round(computedEmi));
    setTotalInterest(Math.round(computedTotalInterest));
    setTotalAmount(Math.round(computedTotalAmount));
  }, [loanAmount, interestRate, loanTenure]);

  return (
    <div>
      {/* Page Header */}
      <section className="section section-light" style={{ paddingBottom: '40px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '20px' }}>
            <h1 className="section-title">Our Loan Products</h1>
            <p>Tailored financial solutions for every stage of your business growth.</p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section">
        <div className="container">
          {loading ? (
            <p style={{ textAlign: 'center' }}>Loading products...</p>
          ) : (
            <div className="grid">
              {products.map(product => (
                <div className="card" key={product.id} style={{ padding: '0', display: 'flex', flexDirection: 'column', height: '100%' }}>
                  <div style={{ position: 'relative', width: '100%', height: '200px', overflow: 'hidden' }}>
                    <img 
                      src={product.image} 
                      alt={product.title} 
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                    />
                    <div style={{ position: 'absolute', bottom: '-20px', left: '20px', background: 'var(--surface-color)', borderRadius: '12px', padding: '10px', boxShadow: 'var(--shadow-md)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ProductIcon name={product.icon} size={24} />
                    </div>
                  </div>
                  
                  <div style={{ padding: '35px 25px 25px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <h3 className="card-title" style={{ fontSize: '1.4rem', marginBottom: '15px' }}>{product.title}</h3>
                    <p style={{ fontSize: '0.95rem', marginBottom: '20px', flexGrow: 1 }}>{product.description}</p>
                    
                    <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column', gap: '8px', background: 'var(--bg-color)', padding: '15px', borderRadius: 'var(--radius-md)' }}>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>
                        <strong>Amount:</strong> <span style={{ color: 'var(--secondary-blue)', fontWeight: 700 }}>{product.amountRange}</span>
                      </div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>
                        <strong>Tenure:</strong> <span style={{ color: 'var(--secondary-blue)', fontWeight: 700 }}>{product.tenureRange}</span>
                      </div>
                    </div>

                    <ul style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {product.benefits && product.benefits.map((benefit, index) => (
                        <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.875rem', color: 'var(--text-main)' }}>
                          <CheckCircle size={16} style={{ color: 'var(--primary-green)', flexShrink: 0 }} />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>

                    <button 
                      className="btn btn-outline" 
                      style={{ width: '100%', marginTop: 'auto' }}
                      onClick={() => setSelectedProduct(product)}
                    >
                      Read More
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Detail Modal */}
      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedProduct(null)}>&times;</button>
            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>
              <div style={{ flex: '1', minWidth: '250px' }}>
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.title} 
                  style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-md)' }} 
                />
                
                <div style={{ marginTop: '25px', background: 'var(--bg-color)', padding: '20px', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ marginBottom: '10px' }}>
                    <strong style={{ color: 'var(--text-main)' }}>Loan Amount:</strong>
                    <div style={{ color: 'var(--secondary-blue)', fontSize: '1.25rem', fontWeight: 800 }}>{selectedProduct.amountRange}</div>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-main)' }}>Loan Tenure:</strong>
                    <div style={{ color: 'var(--secondary-blue)', fontSize: '1.25rem', fontWeight: 800 }}>{selectedProduct.tenureRange}</div>
                  </div>
                </div>
              </div>
              
              <div style={{ flex: '1.5', minWidth: '280px', textAlign: 'left' }}>
                <h2 style={{ color: 'var(--primary-blue)', marginBottom: '15px', fontSize: '2rem' }}>{selectedProduct.title}</h2>
                <p style={{ marginBottom: '20px' }}>{selectedProduct.description}</p>
                
                <h4 style={{ margin: '20px 0 10px', color: 'var(--text-main)', fontSize: '1.1rem', borderBottom: '2px solid var(--primary-green)', paddingBottom: '5px', display: 'inline-block' }}>
                  Eligibility Criteria
                </h4>
                <ul style={{ paddingLeft: '20px', listStyleType: 'disc', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '25px' }}>
                  {selectedProduct.eligibility && selectedProduct.eligibility.map((item, i) => (
                    <li key={i} style={{ fontSize: '0.95rem' }}>{item}</li>
                  ))}
                </ul>

                <h4 style={{ margin: '20px 0 10px', color: 'var(--text-main)', fontSize: '1.1rem', borderBottom: '2px solid var(--primary-green)', paddingBottom: '5px', display: 'inline-block' }}>
                  Documents Required
                </h4>
                <ul style={{ paddingLeft: '20px', listStyleType: 'disc', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {selectedProduct.documents && selectedProduct.documents.map((item, i) => (
                    <li key={i} style={{ fontSize: '0.95rem' }}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div style={{ marginTop: '30px', textAlign: 'right' }}>
              <button className="btn btn-primary" onClick={() => setSelectedProduct(null)}>Close Details</button>
            </div>
          </div>
        </div>
      )}

      {/* EMI Calculator */}
      <section className="section section-light">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">EMI Calculator</h2>
            <p>Plan your finances better. Estimate your monthly installments instantly.</p>
          </div>
          
          <div className="calculator-container">
            <div className="calc-inputs">
              <div className="calc-input-group">
                <div className="calc-label">
                  <span>Loan Amount (₹)</span>
                  <span>₹ {loanAmount.toLocaleString('en-IN')}</span>
                </div>
                <input 
                  type="range" 
                  className="calc-slider" 
                  min="10000" 
                  max="2500000" 
                  step="5000" 
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                />
              </div>
              
              <div className="calc-input-group">
                <div className="calc-label">
                  <span>Interest Rate (% p.a.)</span>
                  <span>{interestRate} % p.a.</span>
                </div>
                <input 
                  type="range" 
                  className="calc-slider" 
                  min="8" 
                  max="24" 
                  step="0.5" 
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number(e.target.value))}
                />
              </div>
              
              <div className="calc-input-group">
                <div className="calc-label">
                  <span>Loan Tenure (Months)</span>
                  <span>{loanTenure} Months</span>
                </div>
                <input 
                  type="range" 
                  className="calc-slider" 
                  min="6" 
                  max="60" 
                  step="1" 
                  value={loanTenure}
                  onChange={(e) => setLoanTenure(Number(e.target.value))}
                />
              </div>
            </div>
            
            <div className="calc-results">
              <div className="result-item">
                <div className="result-label">Equated Monthly Installment (EMI)</div>
                <div className="result-value highlight">₹ {emi.toLocaleString('en-IN')}</div>
              </div>
              <div className="result-item">
                <div className="result-label">Total Interest Payable</div>
                <div className="result-value">₹ {totalInterest.toLocaleString('en-IN')}</div>
              </div>
              <div className="result-item">
                <div className="result-label">Total Payment (Principal + Interest)</div>
                <div className="result-value">₹ {totalAmount.toLocaleString('en-IN')}</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Products;
