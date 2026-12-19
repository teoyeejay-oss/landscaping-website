const form = document.querySelector(".quote-form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    window.location.href = "thanks.html";
  });
}

// The same script runs on every page; keep desktop navigation visible.
const menu = document.querySelector(".menu-toggle");
const nav = document.querySelector("#site-nav");
if (menu && nav) {
  document.documentElement.classList.add("nav-enhanced");
  const setOpen = (open) => {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  };
  menu.addEventListener("click", () => setOpen(menu.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      menu.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest("header")) setOpen(false);
  });
  const wide = window.matchMedia("(min-width: 768px)");
  wide.addEventListener("change", () => setOpen(false));
}
