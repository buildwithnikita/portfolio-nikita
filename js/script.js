// small helper to show the current year and handle contact form
document.getElementById('year').textContent = new Date().getFullYear();


function submitForm(e){
e.preventDefault();
const name = document.getElementById('name').value.trim();
const email = document.getElementById('email').value.trim();
const message = document.getElementById('message').value.trim();


if(!name || !email){
alert('Please provide name and email');
return false;
}


// For a demo site we'll just show a friendly alert.
// Replace with AJAX / email submission endpoint for production.
alert('Thanks, ' + name + '! Your message has been received.');
document.getElementById('contactForm').reset();
return false;
}