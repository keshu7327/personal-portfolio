// Smooth scroll for navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const sectionID = this.getAttribute('href').substring(1);
    const section = document.getElementById(sectionID);
    section.scrollIntoView({ behavior: 'smooth' });
  });
});

// Form validation
document.querySelector('.inner').addEventListener('submit', function (e) {
  e.preventDefault();

  const name = document.querySelector('input[type="text"]').value.trim();
  const email = document.querySelector('input[type="email"]').value.trim();
  const message = document.querySelector('textarea').value.trim();

  if (!name || !email || !message) {
    alert('Please fill in all fields.');
    return;
  }

  if (!validateEmail(email)) {
    alert('Please enter a valid email address.');
    return;
  }

  alert('Thank you for your message, ' + name + '!');

  // Reset the form
  this.reset();
});

// Email format validation
function validateEmail(email) {
  const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  return pattern.test(email.toLowerCase())
}