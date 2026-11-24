import { initThemeToggle } from "./theme-toggle.js";
import { initBurgerMenu } from "./burger-menu.js";

// Fetch a shared HTML component and insert it into its page placeholder.
async function loadComponents(selector, file) {
  const element = document.querySelector(selector);

  if (!element) return;

  const response = await fetch(file);
  const html = await response.text();

  element.innerHTML = html;
}

// Highlight the navigation link that points to the current page.
function setActiveNavigationLink() {
  const navigationLinks = document.querySelectorAll("ul a");
  const currentPath = window.location.pathname;

  navigationLinks.forEach((link) => {
    const linkPath = new URL(link.href).pathname;
    if (linkPath === currentPath) {
      link.classList.add("text-blue-500", "dark:text-blue-400", "transition-colors", "duration-300");
    }
  });
}

// Load shared page elements 
async function initComponents() {
  await Promise.all([
    loadComponents("#header", "/components/header.html"),
    loadComponents("#footer", "/components/footer.html"),
  ]);

  setActiveNavigationLink();
  initThemeToggle();
  initBurgerMenu();
}

initComponents();
