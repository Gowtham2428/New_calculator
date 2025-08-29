function appendToDisplay(value) {
    const display = document.getElementById('display');
    display.value += value;
    document.getElementById('result').innerText = '';
}

function clearDisplay() {
    document.getElementById('display').value = '';
    document.getElementById('result').innerText = '';
}

function calculate() {
    const display = document.getElementById('display');
    const result = document.getElementById('result');
    try {
        // Evaluate the expression safely
        const calculation = display.value;
        if (calculation.trim() === '') {
            result.innerText = 'Enter a calculation';
            return;
        }
        // Only allow numbers and operators
        if (!/^[\d+\-*/.() ]+$/.test(calculation)) {
            result.innerText = 'Invalid input';
            return;
        }
        const evalResult = eval(calculation);
        result.innerText = 'Result: ' + evalResult;
        display.value = evalResult;
    } catch {
        result.innerText = 'Error';
    }
}