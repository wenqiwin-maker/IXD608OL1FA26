// Newsletter form on the home page.
// Nothing is sent anywhere: the browser checks the email address
// (the input is type="email" and required), then we show a thank-you note.

var form = document.getElementById("subscribe-form");
var message = document.getElementById("subscribe-message");

form.addEventListener("submit", function(event) {
	event.preventDefault();
	message.textContent = "You're on the list. Welcome to Far & Found.";
	message.classList.add("success");
	form.reset();
});
