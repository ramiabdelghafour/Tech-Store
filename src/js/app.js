import { initThemeToggle } from "./theme-toggle.js";
import { initBurgerMenu } from "./burger-menu.js";

async function loadComponents(selector, file) {
    const element = document.querySelector(selector);

    if (!element) return;

    const response = await fetch(file);
    const html = await response.text();

    element.innerHTML = html;
}

async function initComponents() {
    await Promise.all([
        loadComponents("#header", "/components/header.html"),
        loadComponents("#footer", "/components/footer.html")
    ]);

    initThemeToggle();
    initBurgerMenu();
}

initComponents();