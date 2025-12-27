const resultInput = document.getElementById('result');

function appendChar(char) {
    resultInput.value += char;
}

function clearResult() {
    resultInput.value = '';
}

function deleteChar() {
    resultInput.value = resultInput.value.slice(0, -1);
}

function calculateResult() {
    try {
        // Using eval() is generally not recommended due to security risks,
        // but it's the simplest way to implement this for a basic calculator.
        resultInput.value = eval(resultInput.value);
    } catch (error) {
        resultInput.value = 'Error';
    }
}
