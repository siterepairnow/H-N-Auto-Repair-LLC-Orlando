// script.js
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const year = document.getElementById("year");
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

year.textContent = new Date().getFullYear();

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = formData.get("name");
  const phone = formData.get("phone");
  const message = formData.get("message");

  const smsBody = encodeURIComponent(
    `Hi H&N Auto Repair, my name is ${name}. My phone number is ${phone}. Vehicle issue: ${message}`
  );

  formNote.textContent = "Opening your phone app now. Calling is still the fastest option.";
  window.location.href = `sms:4078020518?&body=${smsBody}`;
});