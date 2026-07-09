let display = document.getElementById("display");
// Function to append a value to the display
function appendValue(value) {
    // If the display currently shows '0', replace it with the new value; otherwise, append the new value
    if (display.value === '0') { // Check if the display currently shows '0'
        display.value = value; // Replace '0' with the new value
    } else {
        display.value += value; // Append the new value to the existing display value
    }
}
// Function to clear the display
function clearDisplay() {
    display.value = '0'; // Reset the display to '0'
}
// Function to delete the last character from the display
function deleteLast() {
    if (display.value.length > 1) { // Check if there's more than one character in the display
        display.value = display.value.slice(0, -1); // Remove the last character from the display value
    } else {
        display.value = '0'; // If there's only one character left, reset the display to '0'
    }
}
// Function to calculate the result of the expression in the display
function calculateResult() {
    try { // Try to evaluate the expression in the display
    let expression = display.value;
    expression = expression.replace(/\^/g, '**');
    if (expression.includes('√')) {
        expression = expression.replace(/√(\d+(\.\d+)?)/g, 'Math.sqrt($1)'); // Replace '√' with 'Math.sqrt()' for evaluation
    }  
        display.value = eval(expression); // Update the display with the result of the evaluation
    } catch (error) { // Catch any errors that occur during evaluation
        display.value = 'Error'; // Display 'Error' if the expression is invalid
        setTimeout(clearDisplay, 1000); // Clear the display after 1 second if there's an error
    }
}