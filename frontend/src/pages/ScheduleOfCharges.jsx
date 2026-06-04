import React from 'react';

const ScheduleOfCharges = () => {
  return (
    <div style={{ backgroundColor: '#f3f4f6', minHeight: '100vh', padding: '40px 20px', fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
      <div id="print-area" style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        backgroundColor: '#ffffff', 
        padding: '40px', 
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        borderRadius: '8px',
        lineHeight: '1.6',
        color: '#000000',
        overflowX: 'auto'
      }}>
        <div style={{ textAlign: 'right', marginBottom: '20px' }} className="no-print">
          <button 
            onClick={() => window.print()} 
            style={{ 
              backgroundColor: '#f59e0b', 
              color: 'white', 
              border: 'none', 
              padding: '8px 16px', 
              borderRadius: '4px', 
              cursor: 'pointer',
              fontWeight: 'bold',
              fontFamily: 'Inter, sans-serif'
            }}
          >
            Print to PDF
          </button>
        </div>

        <h1 style={{ textAlign: 'center', fontSize: '20px', fontWeight: 'bold', backgroundColor: '#fbbf24', padding: '10px', margin: '0', border: '1px solid #000' }}>
          Sabrimala Fintech (P) Ltd. Productwise Interest Rate
        </h1>

        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '11px', textAlign: 'center', border: '1px solid #000' }}>
          <thead>
            <tr>
              <th colSpan="3" style={{ border: '1px solid #000', padding: '8px', backgroundColor: '#e5e7eb' }}>Loan Details</th>
              <th colSpan="4" style={{ border: '1px solid #000', padding: '8px', backgroundColor: '#bfdbfe' }}>Interest Rate Details</th>
              <th colSpan="2" style={{ border: '1px solid #000', padding: '8px', backgroundColor: '#e5e7eb' }}>Fees and Charges</th>
            </tr>
            <tr style={{ backgroundColor: '#ffffff', fontWeight: 'bold' }}>
              <th style={{ border: '1px solid #000', padding: '8px', width: '8%' }}>Loan Product Name</th>
              <th style={{ border: '1px solid #000', padding: '8px', width: '8%' }}>Loan Amount (Range)</th>
              <th style={{ border: '1px solid #000', padding: '8px', width: '8%' }}>Loan Tenure(Range)</th>
              <th style={{ border: '1px solid #000', padding: '8px', width: '8%' }}>Interest Rate Type</th>
              <th style={{ border: '1px solid #000', padding: '8px', width: '8%' }}>Interest Rate(Minimum) Monthly</th>
              <th style={{ border: '1px solid #000', padding: '8px', width: '8%' }}>Interest Rate(Max)- Monthly</th>
              <th style={{ border: '1px solid #000', padding: '8px', width: '8%' }}>Annual Percentage Rate (APR)</th>
              <th style={{ border: '1px solid #000', padding: '8px', width: '8%' }}>Processing Fee</th>
              <th style={{ border: '1px solid #000', padding: '8px', width: '36%' }}>Other Fees and Charges</th>
            </tr>
            <tr style={{ backgroundColor: '#ffffff', fontWeight: 'bold' }}>
              <th style={{ border: '1px solid #000', padding: '4px' }}></th>
              <th style={{ border: '1px solid #000', padding: '4px' }}></th>
              <th style={{ border: '1px solid #000', padding: '4px' }}></th>
              <th style={{ border: '1px solid #000', padding: '4px' }}>Fixed/Reducing/Floating</th>
              <th style={{ border: '1px solid #000', padding: '4px' }}>%</th>
              <th style={{ border: '1px solid #000', padding: '4px' }}>%</th>
              <th style={{ border: '1px solid #000', padding: '4px' }}>%</th>
              <th style={{ border: '1px solid #000', padding: '4px' }}>%</th>
              <th style={{ border: '1px solid #000', padding: '4px' }}>%</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ border: '1px solid #000', padding: '8px' }}>MSME<br/>(Secured +<br/>Unsecured)</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>10000-2500000</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>Upto 36 Months</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>REDUCING</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>2.16</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>2.41</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>29%</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>UP TO 3.5%</td>
              <td style={{ border: '1px solid #000', padding: '8px', textAlign: 'center' }}>
                LATE PAYMENT CHARGES, SMS, COATS OF INSURANCE, CUSTOMER ON BOARDING<br/>
                EXPENSES, COATS OF INSURANCE, DOCUMENTATION PRINTING & VERIFICATION<br/>
                EXPENSES, IMPS EXPENSES, ECS MANDATE EXPENSES, ELECTRONIC SIGNATURE<br/>
                VERIFICATION EXPENSES, CREDIT BUREAU EXTRACT EXPENSES, GST ON LOAN<br/>
                PROCESSING FEE
              </td>
            </tr>
            <tr>
              <td style={{ border: '1px solid #000', padding: '8px' }}>GOLD LOAN</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>5000-2000000</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>Upto 24 Months</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>FIXED</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>0.9</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>2.25</td>
              <td style={{ border: '1px solid #000', padding: '8px' }}></td>
              <td style={{ border: '1px solid #000', padding: '8px' }}>0.35%</td>
              <td style={{ border: '1px solid #000', padding: '8px', textAlign: 'center' }}>
                OVERDUE INTEREST, PENALTY INTEREST, BOUNCE CHARGES, ACCRUED INTEREST,<br/>
                SMS CHARGES, SERVICE CHARGES, LATE PAYMENT
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <style>{`
        @media print {
          @page {
            size: landscape;
            margin: 10mm;
          }
          body * {
            visibility: hidden;
          }
          .no-print {
            display: none !important;
          }
          #print-area, #print-area * {
            visibility: visible;
          }
          #print-area {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            max-width: none !important;
            background: white !important;
            box-shadow: none !important;
            padding: 0 !important;
            margin: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

export default ScheduleOfCharges;
