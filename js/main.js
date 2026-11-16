// Mobile menu toggle
const menu = document.querySelector(".menu");
const nav = document.querySelector(".links");

if (menu && nav) {
  const setOpen = (open) => {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
    menu.textContent = open ? "Close the menu" : "Open the menu";
  };
  menu.addEventListener("click", () => setOpen(menu.getAttribute("aria-expanded") !== "true"));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setOpen(false)));
}

// Coverage cards: pick that coverage in the form and scroll to it
const select = document.getElementById("coverage-select");
const contact = document.getElementById("contact");
document.querySelectorAll("[data-coverage]").forEach((button) => {
  button.addEventListener("click", () => {
    if (select) select.value = button.dataset.coverage;
    if (contact) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      contact.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    }
  });
});

// Footer year
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
