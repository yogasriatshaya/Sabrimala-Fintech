import React, { useState, useEffect } from 'react';
import { Users, FileBarChart, FileText, Download } from 'lucide-react';

const lendersList = [
  { id: 'yesbank', name: 'YES BANK', logoText: 'YES BANK', color: '#004aad' },
  { id: 'hdfcbank', name: 'HDFC Bank Ltd', logoText: 'HDFC BANK', color: '#004aad' },
  { id: 'federalbank', name: 'FEDERAL Bank Ltd', logoText: 'FEDERAL BANK', color: '#004aad' },
  { id: 'csbbank', name: 'CSB Bank', logoText: 'CSB Bank', color: '#f37021' },
  { id: 'kmcl', name: 'Kiara Microcredit Pvt Ltd', logoText: 'KMCL', color: '#b59a57' },
  { id: 'icicibank', name: 'ICICI BANK', logoText: 'ICICI Bank', color: '#f37021' },
  { id: 'southindianbank', name: 'SOUTH INDIAN BANK', logoText: 'SOUTH INDIAN BANK', color: '#ed1c24' },
  { id: 'mas', name: 'MAS FINANCIAL', logoText: 'MAS', color: '#004aad' },
  { id: 'rblbank', name: 'RBL BANK', logoText: 'RBL BANK', color: '#004aad' },
  { id: 'bajajfinserv', name: 'BAJAJ FINSERV', logoText: 'BAJAJ FINSERV', color: '#0070c0' },
  { id: 'rockland', name: 'ROCKLAND FINSTOCK', logoText: 'ROCKLAND', color: '#004aad' },
  { id: 'rarfincare', name: 'RARFINCARE', logoText: 'RARFINCARE', color: '#82c341' },
  { id: 'dmi', name: 'DMI HOUSING FINANCE', logoText: 'DMI', color: '#0070c0' },
];

const partnersList = [
  { id: 'finhaat', name: 'FINHAAT Insurance Broking', logoText: 'FINHAAT', color: '#0070c0' },
  { id: 'samunnati', name: 'Samunnati Financial Intermediation', logoText: 'Samunnati', color: '#82c341' },
  { id: 'fwwb', name: 'Friends of Women\'s World Banking', logoText: 'FWWB', color: '#004aad' },
  { id: 'lic', name: 'Life Insurance Corporation of India', logoText: 'LIC', color: '#004aad' },
  { id: 'acko', name: 'Acko', logoText: 'ACKO', color: '#8a2be2' },
];

const nonFinancialList = [
  { id: 'aspire', name: 'ASPIRE INNOVATIONS PVT LTD', logoText: 'ASPIRE', color: '#f37021' },
];

const bureaus = [
  { id: 'cibil', name: 'CIBIL', logoText: 'CIBIL', color: '#00a6ca' },
  { id: 'crif', name: 'CRIF High Mark', logoText: 'CRIF', color: '#0033a0' },
  { id: 'equifax', name: 'Equifax', logoText: 'EQUIFAX', color: '#ef3e42' },
  { id: 'experian', name: 'Experian', logoText: 'experian', color: '#4a25aa' },
  { id: 'cisa', name: 'CISA', logoText: 'CISA', color: '#009639' },
];

const associations = [
  { id: 'hubco', name: 'HUBCO', logoText: 'Hubco.in', color: '#000000' },
  { id: 'digio', name: 'DIGIO', logoText: 'digio', color: '#2b3187' },
  { id: 'lic_corp', name: 'LIC CORPORATION OF INDIA', logoText: 'LIC', color: '#004aad' },
  { id: 'sadhan', name: 'SA-DHAN', logoText: 'Sa-Dhan', color: '#a0905a' },
  { id: 'fidc', name: 'FIDC', logoText: 'FIDC', color: '#004aad' },
  { id: 'ageas', name: 'AGEAS FEDERAL', logoText: 'ageasFEDERAL', color: '#e84e0f' },
  { id: 'tataaia', name: 'TATA AIA LIFE', logoText: 'TATA AIA', color: '#000000' },
  { id: 'twineline', name: 'TWINELINE SOFTWARE PVT LTD', logoText: 'TWINELINE', color: '#0070c0' },
];

const LogoCard = ({ item }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div style={{
      background: 'var(--surface-color)',
      border: '1px solid var(--border-color)',
      borderRadius: '4px',
      padding: '15px 10px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
      height: '100%',
      minHeight: '110px'
    }}>
      <div style={{
        flexGrow: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '10px',
        width: '100%',
        height: '50px'
      }}>
        {item.id && !imgError ? (
          <img 
            src={`/images/logos/${item.id}.png`} 
            alt={item.name} 
            onError={() => setImgError(true)}
            style={{ maxHeight: '100%', maxWidth: '80%', objectFit: 'contain' }}
          />
        ) : (
          <span style={{ fontWeight: '900', fontSize: '1.2rem', color: item.color || '#333', textAlign: 'center' }}>
            {item.logoText}
          </span>
        )}
      </div>
      <div style={{
        fontSize: '0.65rem',
        color: 'var(--text-main)',
        textAlign: 'center',
        borderTop: '1px solid var(--border-color)',
        width: '100%',
        paddingTop: '8px',
        textTransform: 'uppercase',
        fontWeight: '600',
        letterSpacing: '0.5px'
      }}>
        {item.name}
      </div>
    </div>
  );
};

function InvestorRelations() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activePartnerTab, setActivePartnerTab] = useState('lender');

  useEffect(() => {
    fetch('/api/documents')
      .then(res => res.json())
      .then(data => {
        setDocuments(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
        // Fallback document list
        setDocuments([
          { id: 1, title: 'Board of Directors Profile', type: 'pdf', category: 'governance' },
          { id: 2, title: 'Corporate Governance Policy', type: 'pdf', category: 'governance' },
          { id: 3, title: 'Code of Conduct', type: 'pdf', category: 'governance' },
          { id: 4, title: 'Annual Report 2025-26', type: 'pdf', category: 'financials' },
          { id: 5, title: 'Annual Report 2024-25', type: 'pdf', category: 'financials' },
          { id: 6, title: 'Fair Practices Code (RBI)', type: 'pdf', category: 'compliance' },
          { id: 7, title: 'Interest Rate Policy', type: 'pdf', category: 'compliance' }
        ]);
      });
  }, []);

  const getByCategory = (cat) => documents.filter(doc => doc.category === cat);

  return (
    <div>
      <section className="section section-light" style={{ paddingBottom: '40px' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '20px' }}>
            <h1 className="section-title">Investor Relations</h1>
            <p>Committed to transparency, corporate governance, and sustainable value creation for our stakeholders.</p>
          </div>
        </div>
      </section>

      {/* Business Performance Analytics */}
      <section className="section">
        <div className="container">
          <h2 className="section-title" style={{ marginBottom: '30px', textAlign: 'center' }}>Business Performance Analytics</h2>
          <div className="grid">
            <div className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', color: 'var(--secondary-blue)' }}>₹100Cr+</h3>
              <p style={{ fontWeight: 600 }}>Assets Under Management (AUM)</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Demonstrating robust growth and portfolio quality across 15+ branches.</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', color: 'var(--secondary-blue)' }}>99.2%</h3>
              <p style={{ fontWeight: 600 }}>Collection Efficiency</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Maintained through strong underwriting and relationship-based recovery models.</p>
            </div>
            <div className="card" style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', color: 'var(--secondary-blue)' }}>18%</h3>
              <p style={{ fontWeight: 600 }}>Year-on-Year Growth</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Consistent expansion in customer base and geographic reach.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Investor Presentations Table */}
      <div style={{ background: 'linear-gradient(to right, #F97316, #EA580C)', color: 'white', padding: '15px', textAlign: 'center', fontWeight: 'bold', fontSize: '1.5rem', marginTop: '20px' }}>
        Investor
      </div>
      <div style={{ background: 'var(--bg-color)', padding: '40px 20px' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'var(--grid-cols-3, repeat(3, 1fr))', gap: '1px', background: 'var(--border-color)', border: '1px solid var(--border-color)' }}>
          <div style={{ background: 'var(--surface-color)', color: 'white', padding: '12px 15px', fontWeight: 'bold', fontSize: '0.9rem' }}>Corporate Presentation</div>
          <div style={{ background: 'var(--surface-color)', color: 'white', padding: '12px 15px', fontWeight: 'bold', fontSize: '0.9rem' }}>Annual Report</div>
          <div style={{ background: 'var(--surface-color)', color: 'white', padding: '12px 15px', fontWeight: 'bold', fontSize: '0.9rem' }}>Annual Returns</div>
          <div style={{ background: 'var(--surface-color)', padding: '15px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Coming Soon</div>
          <div style={{ background: 'var(--surface-color)', padding: '15px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Coming Soon</div>
          <div style={{ background: 'var(--surface-color)', padding: '15px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Coming Soon</div>
        </div>
      </div>

      {/* Growth Partners */}
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        <h2 style={{ color: '#F97316', fontSize: '1.5rem', marginBottom: '10px' }}>Growth Partners</h2>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px', marginBottom: '20px' }}>
          <div style={{ height: '1px', background: 'var(--border-color)', width: '100px' }}></div>
          <span style={{ color: 'var(--text-main)', fontSize: '1.2rem' }}>★</span>
          <div style={{ height: '1px', background: 'var(--border-color)', width: '100px' }}></div>
        </div>
      </div>
      <div style={{ 
        background: 'var(--surface-color)', 
        padding: '15px 20px', 
        textAlign: 'center', 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        gap: '20px', 
        fontWeight: '600', 
        fontSize: '1rem', 
        marginTop: '10px',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
        boxShadow: '0 2px 5px rgba(0,0,0,0.02)'
      }}>
        <span 
          onClick={() => setActivePartnerTab('lender')}
          style={{ cursor: 'pointer', borderBottom: activePartnerTab === 'lender' ? '2px solid var(--secondary-blue)' : '2px solid transparent', paddingBottom: '4px', color: activePartnerTab === 'lender' ? 'var(--text-main)' : 'var(--text-muted)', transition: 'all 0.3s ease' }}
        >Lender</span> <span style={{ color: '#F97316', fontWeight: '700' }}>|</span> 
        <span 
          onClick={() => setActivePartnerTab('partner')}
          style={{ cursor: 'pointer', borderBottom: activePartnerTab === 'partner' ? '2px solid var(--secondary-blue)' : '2px solid transparent', paddingBottom: '4px', color: activePartnerTab === 'partner' ? 'var(--text-main)' : 'var(--text-muted)', transition: 'all 0.3s ease' }}
        >Partners</span> <span style={{ color: '#F97316', fontWeight: '700' }}>|</span> 
        <span 
          onClick={() => setActivePartnerTab('non-financial')}
          style={{ cursor: 'pointer', borderBottom: activePartnerTab === 'non-financial' ? '2px solid var(--secondary-blue)' : '2px solid transparent', paddingBottom: '4px', color: activePartnerTab === 'non-financial' ? 'var(--text-main)' : 'var(--text-muted)', transition: 'all 0.3s ease' }}
        >Non - Financial Partners</span>
      </div>
      <div className="container" style={{ marginTop: '40px', paddingBottom: '40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
          {activePartnerTab === 'lender' && lendersList.map((item, idx) => <LogoCard key={`lender-${idx}`} item={item} />)}
          {activePartnerTab === 'partner' && partnersList.map((item, idx) => <LogoCard key={`partner-${idx}`} item={item} />)}
          {activePartnerTab === 'non-financial' && nonFinancialList.map((item, idx) => <LogoCard key={`non-fin-${idx}`} item={item} />)}
        </div>
      </div>

      {/* Credit Ratings */}
      <section className="section-light" style={{ padding: '40px 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: '#F97316', fontSize: '1.5rem', marginBottom: '20px' }}>Credit Ratings</h2>
          <p style={{ color: 'var(--text-main)' }}>Coming Soon!</p>
        </div>
      </section>

      {/* Credit Bureau */}
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2 style={{ color: '#F97316', fontSize: '1.5rem', marginBottom: '30px' }}>Credit Bureau</h2>
      </div>
      <div className="container" style={{ marginBottom: '50px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
          {bureaus.map((item, idx) => (
            <div key={idx} style={{ width: '220px' }}>
              <LogoCard item={item} />
            </div>
          ))}
        </div>
      </div>

      {/* Industry Associations */}
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h2 style={{ color: '#F97316', fontSize: '1.5rem', marginBottom: '30px' }}>Industry Associations</h2>
      </div>
      <div className="container" style={{ marginBottom: '80px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
          {associations.map((item, idx) => (
            <div key={idx} style={{ width: '220px' }}>
              <LogoCard item={item} />
            </div>
          ))}
        </div>
      </div>

      {/* Documents & Reports */}
      <section className="section section-light" style={{ padding: '60px 0', backgroundColor: 'var(--surface-color)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'var(--grid-cols-2, 1fr 1fr)', gap: '30px', alignItems: 'stretch' }}>
              
              {/* Shareholder Information */}
              <div style={{
                background: 'var(--surface-color)',
                border: '1px solid var(--border-color)',
                borderRadius: '12px',
                padding: '40px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '14px',
                  background: 'rgba(37, 99, 235, 0.1)',
                  color: 'var(--secondary-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '25px'
                }}>
                  <Users size={28} />
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '15px' }}>Shareholder & Governance</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '30px' }}>
                  Access details regarding our equity structure, board profiles, and corporate policies.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: 'auto' }}>
                  {getByCategory('governance').map(doc => (
                    <li key={doc.id}>
                      <a href="#" style={{ display: 'inline-flex', alignItems: 'center', color: 'var(--secondary-blue)', fontWeight: '600', fontSize: '0.95rem', textDecoration: 'none' }} onClick={(e) => e.preventDefault()}>
                        <FileText size={18} style={{ marginRight: '10px' }} /> {doc.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Compliance & Financial Reports */}
              <div style={{
                background: 'var(--surface-color)',
                border: '1px solid var(--border-color)',
                borderRadius: '12px',
                padding: '40px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
                display: 'flex',
                flexDirection: 'column'
              }}>
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '14px',
                  background: 'rgba(37, 99, 235, 0.1)',
                  color: 'var(--secondary-blue)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '25px'
                }}>
                  <FileBarChart size={28} />
                </div>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '700', color: 'var(--text-main)', marginBottom: '15px' }}>Financials & Compliance</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '30px' }}>
                  Review our annual reports, audited statements, and RBI compliance filings.
                </p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: 'auto' }}>
                  {getByCategory('financials').concat(getByCategory('compliance')).map(doc => (
                    <li key={doc.id}>
                      <a href="#" style={{ display: 'inline-flex', alignItems: 'center', color: 'var(--secondary-blue)', fontWeight: '600', fontSize: '0.95rem', textDecoration: 'none' }} onClick={(e) => e.preventDefault()}>
                        <Download size={18} style={{ marginRight: '10px' }} /> {doc.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
        </div>
      </section>
    </div>
  );
}

export default InvestorRelations;
