// this is the connection between our client side and server side 


const API_URL = "http://localhost:3000/api/v1";

function showError(input, message) {
    const field = input.closest('.field');
    const errorBox = field.querySelector('.field-error');

    field.classList.add('invalid');
    field.classList.remove('valid');
    errorBox.textContent = message;
}