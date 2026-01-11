// Get the contact form element
const contactForm = document.getElementById('contactForm');

// Add submit event listener
contactForm.addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent page reload on form submission

  // Get form values (optional, you can use them later)
  const name = this.name.value;
  const email = this.email.value;
  const company = this.company.value;
  const message = this.message.value;

  // Show alert message
  alert
