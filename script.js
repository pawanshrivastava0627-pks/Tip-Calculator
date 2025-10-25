// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Get all necessary DOM elements
    const billInput = document.getElementById('bill');
    const customTipInput = document.getElementById('custom-tip');
    const numPeopleInput = document.getElementById('num-people');
    const tipButtons = document.querySelectorAll('.tip-percent-button');
    const resetButton = document.getElementById('reset-button');
    const tipAmountDisplay = document.getElementById('tip_amount_display');
    const totalAmountDisplay = document.getElementById('total-amount-display');

    // State variables
    let billAmount = 0;
    let tipPercentage = 0;
    let numberOfPeople = 1;
    let activeTipButton = null;

    // Initialize calculator
    initializeCalculator();

    // Event Listeners
    billInput.addEventListener('input', handleBillInput);
    customTipInput.addEventListener('input', handleCustomTipInput);
    numPeopleInput.addEventListener('input', handleNumPeopleInput);
    resetButton.addEventListener('click', resetCalculator);

    // Add click event listeners to all tip buttons
    tipButtons.forEach(button => {
        button.addEventListener('click', handleTipButtonClick);
    });

    // Functions
    function initializeCalculator() {
        updateDisplay();
    }

    function handleBillInput() {
        billAmount = parseFloat(billInput.value) || 0;
        calculateTip();
    }

    function handleCustomTipInput() {
        // Remove active state from any selected tip button
        if (activeTipButton) {
            activeTipButton.classList.remove('active');
            activeTipButton = null;
        }
        
        tipPercentage = parseFloat(customTipInput.value) || 0;
        calculateTip();
    }

    function handleTipButtonClick(event) {
        // Remove active state from previously active button
        if (activeTipButton) {
            activeTipButton.classList.remove('active');
        }
        
        // Set active state on clicked button
        activeTipButton = event.target;
        activeTipButton.classList.add('active');
        
        // Clear custom tip input
        customTipInput.value = '';
        
        // Get tip percentage from button value
        tipPercentage = parseFloat(event.target.value) || 0;
        calculateTip();
    }

    function handleNumPeopleInput() {
        numberOfPeople = parseInt(numPeopleInput.value) || 1;
        
        // Ensure at least 1 person
        if (numberOfPeople < 1) {
            numberOfPeople = 1;
            numPeopleInput.value = 1;
        }
        
        calculateTip();
    }

    function calculateTip() {
        // Validate inputs
        if (billAmount <= 0 || numberOfPeople <= 0) {
            updateDisplay();
            return;
        }

        // Calculate tip amount and total
        const tipAmount = (billAmount * tipPercentage) / 100;
        const totalPerPerson = (billAmount + tipAmount) / numberOfPeople;
        const tipPerPerson = tipAmount / numberOfPeople;

        // Update display
        updateDisplay(tipPerPerson, totalPerPerson);
    }

    function updateDisplay(tipPerPerson = 0, totalPerPerson = 0) {
        // Format numbers to 2 decimal places
        tipAmountDisplay.textContent = `$${tipPerPerson.toFixed(2)}`;
        totalAmountDisplay.textContent = `$${totalPerPerson.toFixed(2)}`;
        
        // Enable/disable reset button based on whether there's data
        const hasData = billAmount > 0 || tipPercentage > 0 || numberOfPeople > 1;
        resetButton.disabled = !hasData;
        
        // Visual feedback for disabled state
        if (resetButton.disabled) {
            resetButton.style.opacity = '0.5';
            resetButton.style.cursor = 'not-allowed';
        } else {
            resetButton.style.opacity = '1';
            resetButton.style.cursor = 'pointer';
        }
    }

    function resetCalculator() {
        // Reset state variables
        billAmount = 0;
        tipPercentage = 0;
        numberOfPeople = 1;
        
        // Reset input fields
        billInput.value = '';
        customTipInput.value = '';
        numPeopleInput.value = '1';
        
        // Remove active state from tip button
        if (activeTipButton) {
            activeTipButton.classList.remove('active');
            activeTipButton = null;
        }
        
        // Reset display
        updateDisplay();
        
        // Focus on bill input for better UX
        billInput.focus();
    }

    // Input validation to prevent negative numbers
    [billInput, customTipInput, numPeopleInput].forEach(input => {
        input.addEventListener('change', function() {
            if (this.value < 0) {
                this.value = Math.abs(this.value);
                // Recalculate based on the corrected value
                if (this === billInput) handleBillInput();
                if (this === customTipInput) handleCustomTipInput();
                if (this === numPeopleInput) handleNumPeopleInput();
            }
        });
    });
});