// script.js - JavaScript for rsvp.html (loaded with defer)

// Grab the elements we need from the page
const form = document.querySelector("form");
const nameBox = document.querySelector("#fullname");
const message = document.querySelector("#message");
const preview = document.querySelector("#preview");

// Feature 1: RSVP says thanks (or warns if the name is empty)
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = nameBox.value.trim(); // trim removes extra spaces

  if (name === "") {
    message.textContent = "Please enter your name before sending your RSVP.";
    message.className = "message warning";
  } else {
    message.textContent = "Thanks, " + name + "! We can't wait to see you.";
    message.className = "message success";
  }
});

// Feature 2: live name preview that updates as the guest types
nameBox.addEventListener("input", function () {
  const name = nameBox.value.trim();

  if (name === "") {
    preview.textContent = "";
  } else {
    preview.textContent = "See you there, " + name + "!";
  }
});