# Sabrimala Fintech Website (React.js + Node.js/Express.js)

This project contains the complete codebase for Sabrimala Fintech, structured into a modern dual-stack architecture:
1. **Frontend**: Built with React.js, Vite, React Router, and Lucide Icons.
2. **Backend**: Built with Node.js, Express.js, and CORS.

## Project Structure
```
sabrimala/
│
├── backend/
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── index.css
│       └── pages/
│           ├── Home.jsx
│           ├── Products.jsx
│           ├── InvestorRelations.jsx
│           ├── Careers.jsx
│           └── Contact.jsx
│
└── README.md
```

## Running the Application

### Prerequisites
Make sure you have Node.js and NPM installed. 

### Step 1: Start the Express Backend Server
1. Open a terminal and navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the server (runs on port 5000):
   ```bash
   npm start
   # Or for development with hot-reload:
   npm run dev
   ```

### Step 2: Start the React Frontend App
1. Open a second terminal and navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server (runs on port 3000):
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your web browser.

## Features Built-in
- **Dynamic Product Loading**: Frontend fetches the list of loan products from the Express backend (`/api/products`).
- **Interactive EMI Calculator**: Fully responsive sliders for principal, rate, and tenure calculation client-side.
- **Investor Portal**: Displays corporate structure and compliance reports fetched from backend.
- **Contact Form**: Form submissions send API requests to `/api/contact` on Express.
- **Careers Section**: Integrated application system sending details to `/api/apply`.
- **Responsive Layout**: Designed with a clean Blue & Green palette focused on financial inclusion and trust.
