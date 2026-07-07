import React, { useState } from 'react';
import { 
  BookOpen, Target, ShieldCheck, ClipboardList, Scale, 
  Coins, Percent, Shield, RotateCcw, Hammer, 
  Unlock, RefreshCw, Fingerprint, Lock, MessageSquare, 
  Layers, ClipboardCheck, Award, Download, UserCheck, FileText, Briefcase
} from 'lucide-react';

const FairPracticeCode = () => {
  const [activeTab, setActiveTab] = useState('eligibility'); // 'eligibility' or 'fpc'

  const fpcSections = [
    {
      id: 1,
      title: "1. INTRODUCTION",
      icon: <BookOpen size={24} style={{ color: '#EA580C' }} />,
      content: "This Fair Practices Code is aimed to provide to all the stake holders, especially borrowers effective overview of practices followed by Sabrimala Fintech Private Limited (“the Company”) in respect of the financial facilities and services offered by the Company to its borrowers. This code seeks to amend and supersede the Fair Practices Code framed by the Company in accordance with Reserve Bank of India guidelines on Fair Practice Code issued by the RBI vide Master Circular RBI/2014-15/34 DNBS (PD) CC No.388/03.10.042/2014-15 dated July 1, 2014, and revised to take into account amendment in the Fair Practices Code for NBFCs as per RBI Master Direction – Non-Banking Financial Company–Non-Systemically Important Non-Deposit taking Company (Reserve Bank) Directions, 2016, as amended from time to time."
    },
    {
      id: 2,
      title: "2. OBJECTIVE OF FAIR PRACTICES CODE",
      icon: <Target size={24} style={{ color: '#EA580C' }} />,
      content: (
        <div>
          <p style={{ marginBottom: '8px' }}>The Objective of the Fair Practices Code is to achieve the following goals:</p>
          <ul style={{ paddingLeft: '20px', margin: 0, listStyleType: 'disc' }}>
            <li>Adopt the best practices followed by entities in the financial and similar service sector while dealing with customers.</li>
            <li>Provide to the customers effective overview of practices followed by the Company in respect of financial facilities and services offered by the Company to its Customers.</li>
            <li>Enable customers to take informed decisions about the financial facilities and services offered by the Company.</li>
            <li>Promote good, fair, transparent and legally tenable practices by setting minimum standards in dealings with customers.</li>
            <li>Enable customers to have better understanding of what they can reasonably expect of the services offered by the Company.</li>
            <li>Reckon with market forces, through competition and strive to achieve higher operating standards.</li>
            <li>Foster fair and cordial relationships between the customers and the Company.</li>
          </ul>
        </div>
      )
    },
    {
      id: 3,
      title: "3. DECLARATIONS & COMMITMENTS",
      icon: <ShieldCheck size={24} style={{ color: '#EA580C' }} />,
      content: (
        <ul style={{ paddingLeft: '20px', margin: 0, listStyleType: 'disc' }}>
          <li>The Company undertakes to abide by all applicable laws, regulations and guidelines passed/issued by the Regulators (RBI, ROC, SEBI, IRDA etc) and other competent authorities.</li>
          <li>The Company is striving for customer satisfaction through efficient, professional and courteous services across all its offices.</li>
          <li>The Company shall consistently strive to meet with and improve upon the internally set benchmarks and practices.</li>
          <li>The Company undertakes not to discriminate against customers on grounds of religion, caste, gender or language.</li>
          <li>The Company will provide clear and full information about its products and services and will not resort to any misleading or potentially misguiding advertisement or publicity.</li>
          <li>The Company undertakes to desist from introducing any products/services having elements of hidden charges or lack of transparency.</li>
        </ul>
      )
    },
    {
      id: 4,
      title: "4. APPLICATION FOR LOAN AND THEIR PROCESSING",
      icon: <ClipboardList size={24} style={{ color: '#EA580C' }} />,
      content: (
        <ul style={{ paddingLeft: '20px', margin: 0, listStyleType: 'disc' }}>
          <li>Prospective customers will be given necessary information adequately explaining the range of loan products available in a language they understand.</li>
          <li>Customers will be explained the processes involved till sanction and disbursement of loans and notified of timeframes.</li>
          <li>The Loan application issued by the Company shall include necessary information and Terms and Conditions affecting the interests of the borrower.</li>
          <li>The Loan Application, Agreement, Receipt, Statement etc. shall be in the English language and explained to the borrower in a language they understand.</li>
          <li>In case of gold loans sanctioned on the same day, acknowledgement is given containing details like loan amount, rate of interest, repayment schedule, and particulars of security.</li>
        </ul>
      )
    },
    {
      id: 5,
      title: "5. LOAN APPRAISAL AND TERMS AND CONDITIONS",
      icon: <Scale size={24} style={{ color: '#EA580C' }} />,
      content: "The borrower shall be given a loan sanction letter containing the information like loan amount, rate of interest, repayment schedule, borrower details etc. in digital form. The Branch Office will also explain the terms and conditions in detail. Subject to receipt of all the requisite information and completion of documentation, loan applications shall be disposed of in the normal course on the same day of receipt of the application form."
    },
    {
      id: 6,
      title: "6. DISBURSEMENT OF LOANS & CHANGES IN TERMS",
      icon: <Coins size={24} style={{ color: '#EA580C' }} />,
      content: "Loans shall be disbursed on executing necessary documents. Any change in the terms and conditions including interest rates, service charges, prepayment charges etc. shall be informed to the borrower in a language known to them. Any changes in interest rates and charges effected shall be only prospective. The Company shall release all securities on repayment of all dues subject to any legitimate right or lien."
    },
    {
      id: 7,
      title: "7. RATE OF INTEREST AND GRADATION OF RISK",
      icon: <Percent size={24} style={{ color: '#EA580C' }} />,
      content: "Interest rates will be annualized rates so that the borrower is aware of the exact rates charged. The decision to give a loan and the interest rate applicable shall be assessed on a case-to-case basis based on multiple parameters such as the type of asset, borrower profile, repayment capacity, LTV ratio, and tenure."
    },
    {
      id: 8,
      title: "8. INSURANCE & STORAGE OF SECURITY",
      icon: <Shield size={24} style={{ color: '#EA580C' }} />,
      content: "The jewellery accepted as collateral security shall be adequately and appropriately insured and kept in the utmost safe custody of the custodians of the Company. Only authorized employees will have access to the safe custody."
    },
    {
      id: 9,
      title: "9. RECALL OF LOAN",
      icon: <RotateCcw size={24} style={{ color: '#EA580C' }} />,
      content: "Any decision pertaining to recall of loan or acceleration of repayment or seeking of any additional securities shall be taken strictly in accordance with the relevant provisions in the respective Loan Agreement."
    },
    {
      id: 10,
      title: "10. AUCTION",
      icon: <Hammer size={24} style={{ color: '#EA580C' }} />,
      content: "If the borrower fails to repay dues despite recall notices, the collateral pledged shall be auctioned. The auction shall be announced to the public by issuing advertisements in at least two newspapers, one in vernacular language and the other in a national daily newspaper."
    },
    {
      id: 11,
      title: "11. RELEASE OF SECURITIES",
      icon: <Unlock size={24} style={{ color: '#EA580C' }} />,
      content: "The Company shall release all securities on repayment of all dues or on realization of the outstanding amount of loan subject to any legitimate right or other claims the Company may have against the borrowers."
    },
    {
      id: 12,
      title: "12. TRANSFER OF ACCOUNT",
      icon: <RefreshCw size={24} style={{ color: '#EA580C' }} />,
      content: "The Company will not entertain any request for transfer of borrowal accounts as this is not practical in the case of loans granted against collateral of gold jewellery pledged. Acceptance or refusal thereof shall be at the discretion of the Company."
    },
    {
      id: 13,
      title: "13. POLICY OF KYC",
      icon: <Fingerprint size={24} style={{ color: '#EA580C' }} />,
      content: "Adequate steps will be taken to ensure that the KYC guidelines stipulated by RBI are complied with and that adequate due diligence is carried out on the customer before extending any loan."
    },
    {
      id: 14,
      title: "14. CONFIDENTIALITY",
      icon: <Lock size={24} style={{ color: '#EA580C' }} />,
      content: "Unless authorized by the borrower, the Company will treat all personal information as private and confidential, except under regulatory directives or statutory requirements."
    },
    {
      id: 15,
      title: "15. CUSTOMERS GRIEVANCE REDRESSAL",
      icon: <MessageSquare size={24} style={{ color: '#EA580C' }} />,
      content: (
        <div>
          <p style={{ margin: '0 0 8px 0' }}><strong>Stage 1:</strong> Register query/complaint with the Branch Manager. Frame: 3 working days.</p>
          <p style={{ margin: '0 0 8px 0' }}><strong>Stage 2:</strong> Call Customer Care at 0674 3137080 / 0674 230399 or email mis@ananditafinance.com. Frame: 5 working days.</p>
          <p style={{ margin: 0 }}><strong>Stage 3:</strong> Contact Grievance Redressal Officer Mr. Bikash D. at sabrimalafpl@gmail.com. Frame: 7 working days.</p>
        </div>
      )
    },
    {
      id: 16,
      title: "16. GENERAL PROVISIONS",
      icon: <Layers size={24} style={{ color: '#EA580C' }} />,
      content: "Normal business hours, list of holidays and changes will be displayed at Branches or on the website. Staff are trained to deal with customers in an appropriate, polite, and professional manner."
    },
    {
      id: 17,
      title: "17. REVIEW OF FAIR PRACTICE CODE",
      icon: <ClipboardCheck size={24} style={{ color: '#EA580C' }} />,
      content: "A periodical review of the Fair Practices Code and functioning thereof will be undertaken by the Company by the Directors or CEO at yearly intervals."
    }
  ];

  const eligibilitySections = [
    {
      id: 1,
      title: "AGE REQUIREMENT",
      icon: <UserCheck size={32} style={{ color: '#EA580C' }} />,
      content: "The applicant must be above 18 years of age at the time of application to apply for any loan product."
    },
    {
      id: 2,
      title: "REQUIRED DOCUMENTS",
      icon: <FileText size={32} style={{ color: '#EA580C' }} />,
      content: "The applicant must possess valid government-issued identity and address proof, such as Aadhaar Card, PAN Card, Voter ID, Passport, or Driving License."
    },
    {
      id: 3,
      title: "STABLE INCOME SOURCE",
      icon: <Briefcase size={32} style={{ color: '#EA580C' }} />,
      content: "The applicant should have a steady and verifiable source of income to ensure smooth and timely repayment of the loan."
    },
    {
      id: 4,
      title: "GOLD OWNERSHIP",
      icon: <Coins size={32} style={{ color: '#EA580C' }} />,
      content: "For Gold Loans, applicants must own the gold ornaments pledged as collateral. All items are subject to same-day valuation and purity appraisal."
    }
  ];

  return (
    <div style={{ backgroundColor: '#f9fafb', minHeight: '100vh', padding: '40px 20px', fontFamily: 'Inter, sans-serif' }}>
      <div id="print-area" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* Header Block */}
        <div className="policy-header" style={{ 
          marginBottom: '30px',
          borderBottom: '1px solid #e5e7eb',
          paddingBottom: '20px'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '15px'
          }}>
            <h1 className="policy-title" style={{ 
              fontFamily: 'var(--font-serif)', 
              fontSize: '2.5rem', 
              color: 'var(--text-main)', 
              margin: 0,
              fontWeight: '700',
              lineHeight: '1.2'
            }}>
              Fair Practices Code & Eligibility
            </h1>
            <button 
              onClick={() => window.print()} 
              style={{ 
                backgroundColor: '#EA580C', 
                color: 'white', 
                border: 'none', 
                padding: '6px 12px', 
                borderRadius: '9999px', 
                cursor: 'pointer',
                fontWeight: '600',
                fontSize: '0.8rem',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 4px 6px -1px rgba(234, 88, 12, 0.2)',
                transition: 'background-color 0.2s',
                flexShrink: 0,
                marginTop: '12px'
              }}
              className="screen-only download-btn"
            >
              <Download size={14} />
              Download PDF
            </button>
          </div>
          <p style={{ color: '#4b5563', marginTop: '12px', fontSize: '1rem', marginBottom: 0 }}>
            Sabrimala Fintech's commitment to transparency, fair practices, and customer satisfaction.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="screen-only tab-container" style={{
          display: 'flex',
          gap: '12px',
          marginBottom: '30px',
          justifyContent: 'flex-start'
        }}>
          <button 
            onClick={() => setActiveTab('eligibility')}
            style={{
              padding: '10px 20px',
              borderRadius: '9999px',
              border: activeTab === 'eligibility' ? 'none' : '1px solid #e5e7eb',
              backgroundColor: activeTab === 'eligibility' ? '#EA580C' : 'white',
              color: activeTab === 'eligibility' ? 'white' : '#4b5563',
              fontWeight: '600',
              fontSize: '0.9rem',
              cursor: 'pointer',
              boxShadow: activeTab === 'eligibility' ? '0 4px 10px rgba(234, 88, 12, 0.15)' : 'none',
              transition: 'all 0.2s'
            }}
          >
            Eligibility Criteria
          </button>
          <button 
            onClick={() => setActiveTab('fpc')}
            style={{
              padding: '10px 20px',
              borderRadius: '9999px',
              border: activeTab === 'fpc' ? 'none' : '1px solid #e5e7eb',
              backgroundColor: activeTab === 'fpc' ? '#EA580C' : 'white',
              color: activeTab === 'fpc' ? 'white' : '#4b5563',
              fontWeight: '600',
              fontSize: '0.9rem',
              cursor: 'pointer',
              boxShadow: activeTab === 'fpc' ? '0 4px 10px rgba(234, 88, 12, 0.15)' : 'none',
              transition: 'all 0.2s'
            }}
          >
            Fair Practices Code
          </button>
        </div>

        {/* Tab Content 1: Eligibility */}
        <div className={`tab-content-eligibility ${activeTab === 'eligibility' ? '' : 'tab-hidden'}`}>
          <h2 className="print-only" style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', borderBottom: '1px solid #000', paddingBottom: '5px' }}>
            ELIGIBILITY CRITERIA
          </h2>
          <div className="policy-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
            gap: '24px' 
          }}>
            {eligibilitySections.map(section => (
              <div key={section.id} className="policy-card" style={{
                backgroundColor: 'white',
                borderRadius: '16px',
                padding: '30px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.01)',
                border: '1px solid #f3f4f6',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div className="policy-icon-container" style={{
                    backgroundColor: '#fff7ed',
                    padding: '12px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {section.icon}
                  </div>
                  <h3 style={{ 
                    fontFamily: 'var(--font-serif)', 
                    fontSize: '1.2rem', 
                    color: 'var(--text-main)', 
                    margin: 0,
                    fontWeight: '600',
                    lineHeight: '1.4'
                  }}>
                    {section.title}
                  </h3>
                </div>
                <div className="policy-body" style={{ 
                  color: '#4b5563', 
                  fontSize: '0.95rem', 
                  lineHeight: '1.6',
                  textAlign: 'justify' 
                }}>
                  {section.content}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tab Content 2: Fair Practices Code */}
        <div className={`tab-content-fpc ${activeTab === 'fpc' ? '' : 'tab-hidden'}`}>
          <h2 className="print-only" style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '20px', borderBottom: '1px solid #000', paddingBottom: '5px', marginTop: '30px' }}>
            FAIR PRACTICES CODE
          </h2>
          <div className="policy-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
            gap: '24px' 
          }}>
            {fpcSections.map(section => (
              <div key={section.id} className="policy-card" style={{
                backgroundColor: 'white',
                borderRadius: '16px',
                padding: '30px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.01)',
                border: '1px solid #f3f4f6',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div className="policy-icon-container" style={{
                    backgroundColor: '#fff7ed',
                    padding: '12px',
                    borderRadius: '12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}>
                    {section.icon}
                  </div>
                  <h3 style={{ 
                    fontFamily: 'var(--font-serif)', 
                    fontSize: '1.2rem', 
                    color: 'var(--text-main)', 
                    margin: 0,
                    fontWeight: '600',
                    lineHeight: '1.4'
                  }}>
                    {section.title}
                  </h3>
                </div>
                <div className="policy-body" style={{ 
                  color: '#4b5563', 
                  fontSize: '0.95rem', 
                  lineHeight: '1.6',
                  textAlign: 'justify' 
                }}>
                  {section.content}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        .download-btn:hover {
          background-color: #c2410c !important;
        }
        @media screen {
          .tab-hidden {
            display: none !important;
          }
        }
        @media (max-width: 768px) {
          .policy-title {
            font-size: 1.5rem !important;
          }
        }
        @media print {
          body * {
            visibility: hidden;
          }
          .screen-only {
            display: none !important;
          }
          .tab-content-eligibility, .tab-content-fpc {
            display: block !important;
          }
          #print-area, #print-area * {
            visibility: visible;
          }
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            box-shadow: none !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .policy-grid {
            display: block !important;
          }
          .policy-card {
            border: none !important;
            box-shadow: none !important;
            padding: 15px 0 !important;
            margin-bottom: 20px !important;
            page-break-inside: avoid;
            border-bottom: 1px solid #e5e7eb !important;
            border-radius: 0 !important;
          }
          .policy-icon-container {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
};

export default FairPracticeCode;
