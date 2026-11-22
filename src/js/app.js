import { initThemeToggle } from "./theme-toggle.js";
import { initBurgerMenu } from "./burger-menu.js";

async function loadComponents() {
  initThemeToggle();
  initBurgerMenu();
}

loadComponents();
