const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mock database for demo purposes
const products = [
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
];

const documents = [
  {
    id: 1,
    title: 'Board of Directors Profile',
    type: 'pdf',
    category: 'governance'
  },
  {
    id: 2,
    title: 'Corporate Governance Policy',
    type: 'pdf',
    category: 'governance'
  },
  {
    id: 3,
    title: 'Code of Conduct',
    type: 'pdf',
    category: 'governance'
  },
  {
    id: 4,
    title: 'Annual Report 2025-26',
    type: 'pdf',
    category: 'financials'
  },
  {
    id: 5,
    title: 'Annual Report 2024-25',
    type: 'pdf',
    category: 'financials'
  },
  {
    id: 6,
    title: 'Fair Practices Code (RBI)',
    type: 'pdf',
    category: 'compliance'
  },
  {
    id: 7,
    title: 'Interest Rate Policy',
    type: 'pdf',
    category: 'compliance'
  }
];

const inquiries = [];
const applications = [];

const notices = [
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
  },
  {
    id: 3,
    title: 'Financial Inclusion drive launched in rural Ganjam district to empower 5000+ women',
    date: 'March 25, 2026',
    category: 'Publication'
  },
  {
    id: 4,
    title: 'Notice regarding revision of Interest Rates for Small Enterprise Loans',
    date: 'February 01, 2026',
    category: 'Notice'
  }
];

// API Routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/documents', (req, res) => {
  res.json(documents);
});

app.get('/api/notices', (req, res) => {
  res.json(notices);
});

app.post('/api/contact', (req, res) => {
  const { name, phone, subject, message } = req.body;
  if (!name || !phone || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const newInquiry = {
    id: inquiries.length + 1,
    name,
    phone,
    subject,
    message,
    date: new Date()
  };

  inquiries.push(newInquiry);
  console.log('Received Inquiry:', newInquiry);
  res.status(201).json({ message: 'Inquiry received successfully', inquiryId: newInquiry.id });
});

app.post('/api/apply', (req, res) => {
  const { name, email, phone, position, message } = req.body;
  if (!name || !email || !phone || !position) {
    return res.status(400).json({ error: 'Name, email, phone, and position are required' });
  }

  const newApplication = {
    id: applications.length + 1,
    name,
    email,
    phone,
    position,
    message,
    date: new Date()
  };

  applications.push(newApplication);
  console.log('Received Application:', newApplication);
  res.status(201).json({ message: 'Application submitted successfully', applicationId: newApplication.id });
});

const fs = require('fs');
const path = require('path');
const https = require('https');

// Helper to download image, handles redirects
const downloadImage = (url, destPath) => {
  if (fs.existsSync(destPath)) {
    console.log(`Image already exists: ${destPath}`);
    return;
  }
  
  // Make sure directory exists
  fs.mkdirSync(path.dirname(destPath), { recursive: true });
  
  const file = fs.createWriteStream(destPath);
  
  const request = (targetUrl) => {
    https.get(targetUrl, (response) => {
      // Handle HTTP redirects (Unsplash URLs redirect to unsplash source CDN)
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        request(response.headers.location);
      } else if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`Downloaded image to ${destPath}`);
        });
      } else {
        fs.unlink(destPath, () => {});
        console.error(`Failed to download ${targetUrl}, Status: ${response.statusCode}`);
      }
    }).on('error', (err) => {
      fs.unlink(destPath, () => {});
      console.error(`Error downloading image ${targetUrl}: ${err.message}`);
    });
  };

  request(url);
};

const setupImages = () => {
  const imagesDir = path.join(__dirname, '..', 'frontend', 'public', 'images');
  console.log(`Setting up local images in ${imagesDir}`);
  
  const imageSources = {
    'micro_loan.png': 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=600',
    'small_loan.png': 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=600',
    'women_loan.png': 'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?w=600',
    'msme_loan.png': 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600',
    'gold_loan.png': 'https://images.unsplash.com/photo-1610375461246-83df859b804d?w=600'
  };

  for (const [filename, url] of Object.entries(imageSources)) {
    const dest = path.join(imagesDir, filename);
    downloadImage(url, dest);
  }

  // Copy uploaded events images
  const srcDir = "C:\\Users\\DELL\\.gemini\\antigravity-ide\\brain\\9f6accb9-2132-46b7-ae67-570de547cc8d";
  const filesToCopy = [
    { src: 'media__1780554768290.jpg', dest: 'event1.jpg' },
    { src: 'media__1780554783421.jpg', dest: 'event2.jpg' },
    { src: 'media__1780554796215.jpg', dest: 'event3.jpg' },
    { src: 'media__1780554810535.jpg', dest: 'event4.jpg' },
    { src: 'media__1780554824620.jpg', dest: 'event5.jpg' }
  ];
  filesToCopy.forEach(f => {
    const srcPath = path.join(srcDir, f.src);
    const destPath = path.join(imagesDir, f.dest);
    if (fs.existsSync(srcPath)) {
      try {
        fs.copyFileSync(srcPath, destPath);
        console.log(`Successfully copied ${f.src} to ${f.dest}`);
      } catch (err) {
        console.error(`Failed to copy ${f.src}:`, err.message);
      }
    } else {
      console.log(`Source path does not exist: ${srcPath}`);
    }
  });
};

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  try {
    setupImages();
  } catch (err) {
    console.error("Failed to setup images automatically:", err);
  }
});
