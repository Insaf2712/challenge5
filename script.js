const exchangeRates = {
    'DZD': 1.0,
    'USD': 0.0074, // 1 DZD ≈ 0.0074 USD
    'EUR': 0.0068, // 1 DZD ≈ 0.0068 EUR
    'GBP': 0.0058  // 1 DZD ≈ 0.0058 GBP
};

const amountInput = document.getElementById('amount');
const fromCurrency = document.getElementById('from-currency');
const toCurrency = document.getElementById('to-currency');
const convertBtn = document.getElementById('convert-btn');
const resetBtn = document.getElementById('reset-btn');
const resultArea = document.getElementById('result-area');

convertBtn.addEventListener('click', () => {
    const amount = parseFloat(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (isNaN(amount) || amount <= 0) {
        resultArea.textContent = 'Please enter a valid amount.';
        resultArea.style.color = '#dc2626'; // Red color for error
        return;
    }

    // Conversion logic
    const amountInDZD = amount / exchangeRates[from];
    const convertedAmount = amountInDZD * exchangeRates[to];

    
    const formattedResult = convertedAmount.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    resultArea.textContent = `${amount} ${from} = ${formattedResult} ${to}`;
    resultArea.style.color = '#4f46e5'; // Primary blue/purple color
});

resetBtn.addEventListener('click', () => {
    amountInput.value = '';
    fromCurrency.selectedIndex = 0;
    toCurrency.selectedIndex = 0;
    resultArea.textContent = '';
});
