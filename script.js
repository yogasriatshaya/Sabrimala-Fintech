document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Set active link based on current page
    const currentLocation = location.href;
    const menuItems = document.querySelectorAll('.nav-links a');
    const menuLength = menuItems.length;
    for (let i = 0; i < menuLength; i++) {
        if (menuItems[i].href === currentLocation) {
            menuItems[i].className = "active";
        }
    }

    // EMI Calculator Logic
    const loanAmountSlider = document.getElementById('loanAmount');
    const interestRateSlider = document.getElementById('interestRate');
    const loanTenureSlider = document.getElementById('loanTenure');

    const amountValue = document.getElementById('amountValue');
    const rateValue = document.getElementById('rateValue');
    const tenureValue = document.getElementById('tenureValue');

    const emiResult = document.getElementById('emiResult');
    const totalInterestResult = document.getElementById('totalInterestResult');
    const totalAmountResult = document.getElementById('totalAmountResult');

    function calculateEMI() {
        if(!loanAmountSlider) return; // Only run on pages with calculator

        let p = parseFloat(loanAmountSlider.value);
        let r = parseFloat(interestRateSlider.value);
        let t = parseFloat(loanTenureSlider.value);

        // Update Display Values
        amountValue.innerText = '₹ ' + p.toLocaleString('en-IN');
        rateValue.innerText = r + ' % p.a.';
        tenureValue.innerText = t + ' Months';

        // Monthly interest rate
        let r_monthly = r / 12 / 100;

        // EMI Formula: P * r * (1+r)^n / ((1+r)^n - 1)
        let emi = p * r_monthly * Math.pow(1 + r_monthly, t) / (Math.pow(1 + r_monthly, t) - 1);
        let totalAmount = emi * t;
        let totalInterest = totalAmount - p;

        // Format to Indian Currency standard
        emiResult.innerText = '₹ ' + Math.round(emi).toLocaleString('en-IN');
        totalInterestResult.innerText = '₹ ' + Math.round(totalInterest).toLocaleString('en-IN');
        totalAmountResult.innerText = '₹ ' + Math.round(totalAmount).toLocaleString('en-IN');
    }

    if(loanAmountSlider) {
        loanAmountSlider.addEventListener('input', calculateEMI);
        interestRateSlider.addEventListener('input', calculateEMI);
        loanTenureSlider.addEventListener('input', calculateEMI);
        
        // Initial calculation
        calculateEMI();
    }
});
