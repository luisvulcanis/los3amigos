const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");
const pageLinks = document.querySelectorAll("[data-page]");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const contactForm = document.querySelector("#contact-form");

function showPage(pageName, updateHistory = true) {
  const target = document.querySelector(`[data-section="${pageName}"]`);
  if (!target) return;

  pages.forEach((page) => page.classList.toggle("active", page === target));
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.dataset.page === pageName);
  });

  if (updateHistory) {
    history.pushState({ page: pageName }, "", `#${pageName}`);
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
  closeMenu();
}

function closeMenu() {
  menuToggle.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Abrir menu");
  mainNav.classList.remove("open");
}

pageLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showPage(link.dataset.page);
  });
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("open");
  mainNav.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

window.addEventListener("popstate", () => {
  const pageName = location.hash.slice(1) || "inicio";
  showPage(pageName, false);
});

const initialPage = location.hash.slice(1);
if (initialPage && document.querySelector(`[data-section="${initialPage}"]`)) {
  showPage(initialPage, false);
}

const gallery = document.querySelector("#photo-gallery");

if (gallery) {
  for (let number = 1; number <= 15; number += 1) {
    const paddedNumber = String(number).padStart(3, "0");
    const fileName = number === 11 ? "011.JPG" : `${paddedNumber}.jpg`;
    const item = document.createElement("button");
    item.className = "gallery-item";
    item.type = "button";
    item.setAttribute("aria-label", `Ampliar foto ${paddedNumber}`);

    const image = document.createElement("img");
    image.src = `img/${fileName}`;
    image.alt = `Los Três Amigos - foto ${paddedNumber}`;
    image.loading = "lazy";
    item.appendChild(image);

    const preview = document.createElement("img");
    preview.className = "gallery-preview";
    preview.src = `img/${fileName}`;
    preview.alt = "";
    preview.setAttribute("aria-hidden", "true");
    item.appendChild(preview);

    gallery.appendChild(item);
  }
}
