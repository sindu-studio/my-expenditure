let chartInstance = null;

// Months array
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Initialize on page load
window.addEventListener('DOMContentLoaded', function() {
    initializeDefaultValues();
    addInputEventListeners();
    updateTotals();
    
    const generateChartBtn = document.getElementById('generateChartBtn');
    generateChartBtn.addEventListener('click', generateChart);
    
    const downloadChartBtn = document.getElementById('downloadChartBtn');
    downloadChartBtn.addEventListener('click', downloadChart);
    
    const usernameForm = document.getElementById('usernameForm');
    usernameForm.addEventListener('submit', handleUsernameSubmit);
});

/**
 * Generate random value between min and max
 * @param {number} min - Minimum value
 * @param {number} max - Maximum value
 * @returns {number} Random value with 2 decimal places
 */
function getRandomValue(min, max) {
    return parseFloat((Math.random() * (max - min) + min).toFixed(2));
}

/**
 * Initialize input fields with random default values
 */
function initializeDefaultValues() {
    const incomeInputs = document.querySelectorAll('.income-input');
    const expenseInputs = document.querySelectorAll('.expense-input');
    
    incomeInputs.forEach(input => {
        input.value = getRandomValue(500, 1000);
    });
    
    expenseInputs.forEach(input => {
        input.value = getRandomValue(50, 100);
    });
}

/**
 * Add event listeners to all input fields for real-time total updates
 */
function addInputEventListeners() {
    const inputs = document.querySelectorAll('.income-input, .expense-input');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            updateTotals();
            // Auto-update chart if it's already been generated
            if (chartInstance) {
                generateChart();
            }
        });
    });
}

/**
 * Calculate and display monthly totals
 */
function updateTotals() {
    const incomeInputs = document.querySelectorAll('.income-input');
    const expenseInputs = document.querySelectorAll('.expense-input');
    
    let incomeTotal = 0;
    let expenseTotal = 0;
    
    incomeInputs.forEach(input => {
        incomeTotal += parseFloat(input.value) || 0;
    });
    
    expenseInputs.forEach(input => {
        expenseTotal += parseFloat(input.value) || 0;
    });
    
    // Display totals formatted to 2 decimal places
    document.getElementById('incomeTotalDisplay').textContent = incomeTotal.toFixed(2);
    document.getElementById('expenseTotalDisplay').textContent = expenseTotal.toFixed(2);
}

/**
 * Capture income and expense data from form inputs
 * @returns {Object} Object with incomeData and expenseData arrays
 */
function captureData() {
    const incomeInputs = document.querySelectorAll('.income-input');
    const expenseInputs = document.querySelectorAll('.expense-input');
    
    const incomeData = [];
    const expenseData = [];
    
    incomeInputs.forEach(input => {
        const value = parseFloat(input.value) || 0;
        incomeData.push(value);
    });
    
    expenseInputs.forEach(input => {
        const value = parseFloat(input.value) || 0;
        expenseData.push(value);
    });
    
    return { incomeData, expenseData };
}

/**
 * Validate that at least some data has been entered
 * @param {Array} incomeData - Income values
 * @param {Array} expenseData - Expense values
 * @returns {boolean} True if valid data exists
 */
function validateData(incomeData, expenseData) {
    const hasIncomeData = incomeData.some(val => val > 0);
    const hasExpenseData = expenseData.some(val => val > 0);
    return hasIncomeData || hasExpenseData;
}

/**
 * Generate and render the chart
 */
function generateChart() {
    const { incomeData, expenseData } = captureData();
    
    // Validate data
    if (!validateData(incomeData, expenseData)) {
        alert('Please enter at least some data in the Data tab before generating the chart.');
        return;
    }
    
    // Switch to Chart tab
    const chartTab = document.getElementById('chart-tab');
    const tabInstance = bootstrap.Tab.getOrCreateInstance(chartTab);
    tabInstance.show();
    
    // Get canvas context
    const canvas = document.getElementById('myChart');
    const ctx = canvas.getContext('2d');
    
    // Destroy existing chart if it exists
    if (chartInstance) {
        chartInstance.destroy();
    }
    
    // Hide empty message
    document.getElementById('emptyChartMessage').style.display = 'none';
    
    // Create new chart
    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Income',
                    data: incomeData,
                    backgroundColor: 'rgba(75, 192, 192, 0.7)',
                    borderColor: 'rgba(75, 192, 192, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Expenses',
                    data: expenseData,
                    backgroundColor: 'rgba(255, 99, 132, 0.7)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        padding: 15
                    }
                },
                title: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Amount ($)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: 'Month'
                    }
                }
            }
        }
    });
}

/**
 * Download the chart as a PNG file
 */
function downloadChart() {
    if (!chartInstance) {
        alert('Please generate the chart first before downloading.');
        return;
    }
    
    // Get the canvas element
    const canvas = document.getElementById('myChart');
    
    // Convert canvas to blob and download
    canvas.toBlob(function(blob) {
        // Create a temporary download link
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'chart.png';
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Clean up the object URL
        URL.revokeObjectURL(url);
    });
}

/**
 * Validate username format requirements
 * @param {string} username - Username to validate
 * @returns {Object} Validation result with isValid and message properties
 */
function validateUsername(username) {
    const errors = [];
    
    if (username.length < 5) {
        errors.push('Must be at least 5 characters long');
    }
    
    if (!/[A-Z]/.test(username)) {
        errors.push('Must contain at least 1 uppercase letter');
    }
    
    if (!/[0-9]/.test(username)) {
        errors.push('Must contain at least 1 number');
    }
    
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(username)) {
        errors.push('Must contain at least 1 special character');
    }
    
    return {
        isValid: errors.length === 0,
        message: errors.length === 0 ? 'Username is valid!' : 'Username is invalid:\n' + errors.join('\n')
    };
}

/**
 * Handle username form submission
 * @param {Event} event - Form submission event
 */
function handleUsernameSubmit(event) {
    event.preventDefault();
    
    const usernameInput = document.getElementById('usernameInput');
    const username = usernameInput.value.trim();
    
    const validation = validateUsername(username);
    
    if (validation.isValid) {
        alert(validation.message + '\n\nWelcome, ' + username + '!');
        // Optionally clear the input after successful submission
        // usernameInput.value = '';
    } else {
        alert(validation.message);
    }
}