const form = document.querySelector(".quote-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  window.location.href = "thanks.html";
});
