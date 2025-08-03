function setColorScheme(scheme) {
    document.body.className = scheme;
}

function calculateBusinessZakat() {
    const income = parseFloat(document.getElementById('businessIncome').value);
    const zakat = income * 0.025;
    document.getElementById('businessZakatResult').innerText = `Business Zakat: ${zakat.toFixed(2)}`;
}

function calculateIncomeZakat() {
    const income = parseFloat(document.getElementById('income').value);
    const zakat = income * 0.025;
    document.getElementById('incomeZakatResult').innerText = `Income Zakat: ${zakat.toFixed(2)}`;
}

function calculateGoldZakat() {
    const weight = parseFloat(document.getElementById('goldWeight').value);
    const zakat = weight * 0.025;
    document.getElementById('goldZakatResult').innerText = `Gold Zakat: ${zakat.toFixed(2)}`;
}

function calculateSavingsZakat() {
    const savings = parseFloat(document.getElementById('savings').value);
    const zakat = savings * 0.025;
    document.getElementById('savingsZakatResult').innerText = `Savings Zakat: ${zakat.toFixed(2)}`;
}

document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="text"]');

    inputs.forEach(input => {
        input.addEventListener('input', function() {
            validateInput(input);
        });
    });
});

function validateInput(input) {
    const value = input.value;
    const errorSpan = document.getElementById(input.id + 'Error');
    if (!/^\d*\.?\d*$/.test(value)) {
        errorSpan.textContent = 'Please enter a valid number';
        errorSpan.style.display = 'inline';
    } else {
        errorSpan.textContent = '';
        errorSpan.style.display = 'none';
    }
}

function calculateBusinessZakat() {
    const businessIncome = document.getElementById('businessIncome').value;
    if (confirm(`You entered: ${businessIncome}. Do you want to proceed with the calculation?`)) {
        const resultElement = document.getElementById('businessZakatResult');
        if (businessIncome && !isNaN(businessIncome)) {
            const zakat = businessIncome * 0.025;
            resultElement.textContent = `Your Business Zakat is: ${zakat.toFixed(2)}`;
        }
    }
}

function calculateIncomeZakat() {
    const income = document.getElementById('income').value;
    if (confirm(`You entered: ${income}. Do you want to proceed with the calculation?`)) {
        const resultElement = document.getElementById('incomeZakatResult');
        if (income && !isNaN(income)) {
            const zakat = income * 0.025;
            resultElement.textContent = `Your Income Zakat is: ${zakat.toFixed(2)}`;
        }
    }
}

function calculateGoldZakat() {
    const goldWeight = document.getElementById('goldWeight').value;
    if (confirm(`You entered: ${goldWeight}. Do you want to proceed with the calculation?`)) {
        const resultElement = document.getElementById('goldZakatResult');
        if (goldWeight && !isNaN(goldWeight)) {
            const zakat = goldWeight * 0.025;
            resultElement.textContent = `Your Gold Zakat is: ${zakat.toFixed(2)}`;
        }
    }
}

function calculateSavingsZakat() {
    const savings = document.getElementById('savings').value;
    if (confirm(`You entered: ${savings}. Do you want to proceed with the calculation?`)) {
        const resultElement = document.getElementById('savingsZakatResult');
        if (savings && !isNaN(savings)) {
            const zakat = savings * 0.025;
            resultElement.textContent = `Your Savings Zakat is: ${zakat.toFixed(2)}`;
        }
    }
}

// Store the input history
let history = [];
let historyIndex = -1;

function saveState(inputId) {
    const input = document.getElementById(inputId);
    history = history.slice(0, historyIndex + 1);
    history.push({ id: inputId, value: input.value });
    historyIndex++;
}

function undo() {
    if (historyIndex > 0) {
        historyIndex--;
        const state = history[historyIndex];
        document.getElementById(state.id).value = state.value;
    }
}

function redo() {
    if (historyIndex < history.length - 1) {
        historyIndex++;
        const state = history[historyIndex];
        document.getElementById(state.id).value = state.value;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input[type="text"]');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            saveState(input.id);
            validateInput(input);
        });
    });
});

function validateInput(input) {
    const value = input.value;
    const errorSpan = document.getElementById(input.id + 'Error');
    if (!/^\d*\.?\d*$/.test(value)) {
        errorSpan.textContent = 'Please enter a valid number';
        errorSpan.style.display = 'inline';
    } else {
        errorSpan.textContent = '';
        errorSpan.style.display = 'none';
    }
}

function calculateBusinessZakat() {
    const businessIncome = document.getElementById('businessIncome').value;
    if (confirm(`You entered: ${businessIncome}. Do you want to proceed with the calculation?`)) {
        const resultElement = document.getElementById('businessZakatResult');
        if (businessIncome && !isNaN(businessIncome)) {
            const zakat = businessIncome * 0.025;
            resultElement.textContent = `Your Business Zakat is: ${zakat.toFixed(2)}`;
        }
    }
}

function calculateIncomeZakat() {
    const income = document.getElementById('income').value;
    if (confirm(`You entered: ${income}. Do you want to proceed with the calculation?`)) {
        const resultElement = document.getElementById('incomeZakatResult');
        if (income && !isNaN(income)) {
            const zakat = income * 0.025;
            resultElement.textContent = `Your Income Zakat is: ${zakat.toFixed(2)}`;
        }
    }
}

function calculateGoldZakat() {
    const goldWeight = document.getElementById('goldWeight').value;
    if (confirm(`You entered: ${goldWeight}. Do you want to proceed with the calculation?`)) {
        const resultElement = document.getElementById('goldZakatResult');
        if (goldWeight && !isNaN(goldWeight)) {
            const zakat = goldWeight * 0.025;
            resultElement.textContent = `Your Gold Zakat is: ${zakat.toFixed(2)}`;
        }
    }
}

function calculateSavingsZakat() {
    const savings = document.getElementById('savings').value;
    if (confirm(`You entered: ${savings}. Do you want to proceed with the calculation?`)) {
        const resultElement = document.getElementById('savingsZakatResult');
        if (savings && !isNaN(savings)) {
            const zakat = savings * 0.025;
            resultElement.textContent = `Your Savings Zakat is: ${zakat.toFixed(2)}`;
        }
    }
}

function clearForm(formId) {
    const form = document.getElementById(formId);
    form.reset();
    const resultId = formId.replace('Form', 'Result');
    document.getElementById(resultId).textContent = '';
    const errorSpans = form.querySelectorAll('.error-message');
    errorSpans.forEach(span => {
        span.textContent = '';
        span.style.display = 'none';
    });
    history = [];
    historyIndex = -1;
}
