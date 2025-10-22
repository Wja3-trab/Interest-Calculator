document.addEventListener('DOMContentLoaded', () => {
    const calculator = document.querySelector('.calculator');
    const amountInput = document.getElementById('baseAmountId');
    const depositInput = document.getElementById('depositId');
    const interestInput = document.getElementById('interestId');
    const intervalInput = document.getElementById('intervalId');
    const yearsInput = document.getElementById('yearsId');
    const chartElem = document.getElementById('myChart');
    const bfiCell = document.getElementById('bfi');
    const totalCell = document.getElementById('total');
    const procentCell = document.getElementById('procent');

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
        const bfiValue = totalPeriods * deposit + baseAmount;
        const result = Math.round((baseAmount * Math.pow(1 + periodicRate, totalPeriods) + (deposit * ((Math.pow(1 + periodicRate, totalPeriods) - 1) / periodicRate))) * 100) / 100.0;

        bfiCell.textContent = bfiValue;
        totalCell.textContent = result;
        const procentValue = Math.round(((result - bfiValue) / bfiValue) * 10000) / 100.0;
        procentCell.textContent = `${procentValue} %`;

        drawChart([bfiValue, result]);
    });

    const drawChart = (arr) => {
        chartElem.style.display = 'block';
        const ctx = chartElem.getContext('2d');
        const myChart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Before Interest', 'Total'],
                datasets: [{
                    label: 'Gains',
                    data: arr,
                    borderColor: 'rgba(75, 192, 192, 1)',
                    fill: true
                }]
            },
            options: {
                maintainAspectRatio: false,
                responsive: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
});