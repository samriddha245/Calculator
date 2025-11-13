let display = document.getElementById('display');

function appendToDisplay(value) {
    display.value += value;
}

function backspace() {
    display.value = display.value.slice(0, -1); // Removes the last character
}
function clearDisplay() {
    display.value = '';
}
function calculateResult() {
    try {
        display.value = eval(display.value);
    } catch (e) {
        display.value = 'Error';
    }
}
