
// Tour data: same names and prices as the tour table (USD per person)
var tours = {
    tashkent:  { name: 'Old Tashkent Walk',     price: 35 },
    samarkand: { name: 'Registan & Gur-e-Amir', price: 120 },
    khiva:     { name: 'Khiva Itchan Kala',     price: 210 }
};

var GROUP_SIZE = 5;       // 5 or more travellers get a discount
var DISCOUNT_PERCENT = 10;
var MAX_TRAVELLERS = 12;

// Find the elements we need on the page
var form = document.getElementById('booking-form');
var nameInput = document.getElementById('full-name');
var emailInput = document.getElementById('email');
var tourSelect = document.getElementById('tour');
var travellersInput = document.getElementById('travellers');
var dateInput = document.getElementById('travel-date');

var nameError = document.getElementById('name-error');
var emailError = document.getElementById('email-error');
var travellersError = document.getElementById('travellers-error');
var dateError = document.getElementById('date-error');

var totalLine = document.getElementById('total-line');
var discountLine = document.getElementById('discount-line');
var noDiscountLine = document.getElementById('no-discount');
var finalLine = document.getElementById('final-line');
var confirmation = document.getElementById('confirmation');

// Show whole numbers without decimals (360) and others with two (157.50)
function formatMoney(amount) {
    if (Number.isInteger(amount)) {
        return String(amount);
    }
    return amount.toFixed(2);
}

// Return the number of travellers, or null if it is not a whole number from 1 to 12
function getTravellers() {
    var text = travellersInput.value.trim();
    var number = Number(text);
    if (text === '' || !Number.isInteger(number) || number < 1 || number > MAX_TRAVELLERS) {
        return null;
    }
    return number;
}

// Work out the price for the current selection
function calculateTotal() {
    var travellers = getTravellers();
    if (travellers === null) {
        return null;
    }
    var tour = tours[tourSelect.value];
    var subtotal = travellers * tour.price;
    var discount = 0;
    if (travellers >= GROUP_SIZE) {
        discount = subtotal * DISCOUNT_PERCENT / 100;
    }
    return {
        tour: tour,
        travellers: travellers,
        subtotal: subtotal,
        discount: discount,
        finalTotal: subtotal - discount
    };
}

// Update the price box (runs every time the tour or travellers change)
function updatePrice() {
    var result = calculateTotal();

    if (result === null) {
        totalLine.textContent = 'Enter 1 to 12 travellers to see the total.';
        discountLine.textContent = '';
        noDiscountLine.textContent = '';
        finalLine.textContent = '';
        return;
    }

    // Example: Total: 3 × 120 USD = 360 USD
    totalLine.textContent = 'Total: ' + result.travellers + ' \u00D7 ' + result.tour.price +
        ' USD = ' + formatMoney(result.subtotal) + ' USD';

    if (result.discount > 0) {
        discountLine.textContent = 'Group discount applied (' + DISCOUNT_PERCENT + '% for ' +
            GROUP_SIZE + ' or more travellers): -' + formatMoney(result.discount) + ' USD';
        noDiscountLine.textContent = '';
    } else {
        discountLine.textContent = '';
        noDiscountLine.textContent = 'No group discount yet. Groups of ' + GROUP_SIZE +
            ' or more travellers get ' + DISCOUNT_PERCENT + '% off.';
    }

    finalLine.textContent = 'Final amount to pay: ' + formatMoney(result.finalTotal) + ' USD';
}

// Today as YYYY-MM-DD (the format used by <input type="date">)
function getToday() {
    var now = new Date();
    var month = String(now.getMonth() + 1).padStart(2, '0');
    var day = String(now.getDate()).padStart(2, '0');
    return now.getFullYear() + '-' + month + '-' + day;
}

// Remove an error message and the red border from one field
function clearError(input, messageElement) {
    input.classList.remove('input-error');
    messageElement.textContent = '';
}

// Show an error message and highlight the field
function showError(input, messageElement, message) {
    input.classList.add('input-error');
    messageElement.textContent = message;
}

// Check every field. Returns true only when everything is valid.
function validateForm() {
    var isValid = true;
    var firstInvalid = null;

    clearError(nameInput, nameError);
    clearError(emailInput, emailError);
    clearError(travellersInput, travellersError);
    clearError(dateInput, dateError);

    if (nameInput.value.trim() === '') {
        showError(nameInput, nameError, 'Please enter your full name.');
        isValid = false;
        firstInvalid = firstInvalid || nameInput;
    }

    if (emailInput.value.indexOf('@') === -1) {
        showError(emailInput, emailError, 'Please enter a valid email address that contains @.');
        isValid = false;
        firstInvalid = firstInvalid || emailInput;
    }

    if (getTravellers() === null) {
        showError(travellersInput, travellersError, 'Number of travellers must be a whole number from 1 to 12.');
        isValid = false;
        firstInvalid = firstInvalid || travellersInput;
    }

    if (dateInput.value !== '' && dateInput.value < getToday()) {
        showError(dateInput, dateError, 'Travel date cannot be in the past.');
        isValid = false;
        firstInvalid = firstInvalid || dateInput;
    }

    if (firstInvalid !== null) {
        firstInvalid.focus();
    }
    return isValid;
}

// ----- Events -----

// Live price: update immediately when the tour or number of travellers changes
tourSelect.addEventListener('change', updatePrice);
travellersInput.addEventListener('input', updatePrice);
travellersInput.addEventListener('change', updatePrice);

// Remove an error as soon as the user starts fixing that field
nameInput.addEventListener('input', function () { clearError(nameInput, nameError); });
emailInput.addEventListener('input', function () { clearError(emailInput, emailError); });
travellersInput.addEventListener('input', function () { clearError(travellersInput, travellersError); });
dateInput.addEventListener('change', function () { clearError(dateInput, dateError); });

// Submit: stop the page reload, validate, then show the confirmation
form.addEventListener('submit', function (event) {
    event.preventDefault();
    confirmation.textContent = '';

    if (!validateForm()) {
        return;
    }

    var result = calculateTotal();
    var message = 'Thank you, ' + nameInput.value.trim() + '! Your request for "' +
        result.tour.name + '" (' + result.travellers + ' traveller' +
        (result.travellers === 1 ? '' : 's');
    if (dateInput.value !== '') {
        message += ', ' + dateInput.value;
    }
    message += ') has been recorded. Final total: ' + formatMoney(result.finalTotal) + ' USD. ' +
        'This is a browser-only demonstration: nothing is sent or saved and no real booking has been made.';

    confirmation.textContent = message;   // textContent keeps user text safe
});

// ----- Start-up -----

// Dates in the past cannot be chosen
dateInput.min = getToday();

// A card on the home page links here with ?tour=samarkand, so pre-select that tour
var params = new URLSearchParams(window.location.search);
var requestedTour = params.get('tour');
if (requestedTour !== null && tours.hasOwnProperty(requestedTour)) {
    tourSelect.value = requestedTour;
}

updatePrice();   // show the total as soon as the page opens
