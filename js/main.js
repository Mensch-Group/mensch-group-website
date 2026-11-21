// Mobile menu toggle
const menu = document.querySelector(".menu");
const nav = document.querySelector(".links");

if (menu && nav) {
  const setOpen = (open) => {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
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

// Coverage carousel: arrow buttons move one card at a time
const row = document.querySelector(".coverage");
const arrows = document.querySelectorAll(".swipe-arrow");
if (row && arrows.length) {
  const update = () => {
    const max = row.scrollWidth - row.clientWidth - 2;
    arrows.forEach((a) => {
      a.disabled = a.dataset.dir === "-1" ? row.scrollLeft <= 2 : row.scrollLeft >= max;
    });
  };
  arrows.forEach((a) => {
    a.addEventListener("click", () => {
      const card = row.querySelector(".coverage-card");
      const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
      const step = card ? card.getBoundingClientRect().width + gap : row.clientWidth * 0.8;
      row.scrollBy({ left: step * Number(a.dataset.dir), behavior: "smooth" });
    });
  });
  row.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}
