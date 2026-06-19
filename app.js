const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#siteNav");
const navLinks = document.querySelectorAll(".site-nav a");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

function setMenu(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  siteNav.classList.toggle("open", open);
  document.body.classList.toggle("menu-open", open);
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenu(!isOpen);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  formStatus.textContent = name
    ? `Gracias, ${name}. Dejé registrada la consulta en esta demo.`
    : "Gracias. Dejé registrada la consulta en esta demo.";
  contactForm.reset();
});
