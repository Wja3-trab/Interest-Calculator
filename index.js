document.addEventListener('DOMContentLoaded', () => {
    const calculator = document.querySelector('.calculator');
    const amountInput = document.getElementById('baseAmountId');
    const depositInput = document.getElementById('depositId');
    const interestInput = document.getElementById('interestId');
    const intervalInput = document.getElementById('intervalId');
    const yearsInput = document.getElementById('yearsId');
    const resultSpan = document.getElementById('result');

    calculator.addEventListener('submit', (e) => {
        e.preventDefault();
        const baseAmount = parseFloat(amountInput.value);
        const deposit = parseFloat(depositInput.value);
        const interest = parseFloat(interestInput.value) / 100;
        const intervalAmount = parseInt(intervalInput.value);
        const years = parseInt(yearsInput.value);
        console.table({
            'Amount': baseAmount,
            'Deposit': deposit,
            'Interest': interest,
            'Interval': intervalAmount,
            'Years': years
        });
        const totalPeriods = intervalAmount * years;
        const periodicRate = interest / intervalAmount;
        const result = Math.round((baseAmount * Math.pow(1 + periodicRate, totalPeriods) + (deposit * ((Math.pow(1 + periodicRate, totalPeriods) - 1) / periodicRate))) * 100) / 100.0;
        resultSpan.textContent = result;
    })
});