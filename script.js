const contactForm = document.getElementById('contact-form');
const successMessage = document.getElementById('success-message');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent the default form submission
const name = document.getElementById('name').value;
const email = document.getElementById('email').value;
const message = document.getElementById('message').value;
if (name.trim() === '' || email.trim() === '' || message.trim() === '') {
        successMessage.textContent = 'Please fill in all fields.';
        successMessage.style.color = 'red'
        else {
        successMessage.textContent = "Thank you,"+ name + "! Your message has been sent.";
        successMessage.style.color = 'green';
        contactForm.reset(); // Reset the form fields       
    }