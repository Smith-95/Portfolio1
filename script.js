document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault(); // stop form from reloading the page

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const responseMsg = document.getElementById("responseMsg");

  if (name === "" || email === "" || message === "") {
    responseMsg.textContent = "⚠ Please fill all fields.";
    responseMsg.style.color = "red";
  } else {
    responseMsg.textContent = "✅ Message sent successfully!";
    responseMsg.style.color = "green";
    document.getElementById("contactForm").reset();
  }
});