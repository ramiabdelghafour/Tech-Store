export function initBurgerMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const topBar = document.getElementById("top-bar");
  const middleBar = document.getElementById("middle-bar");
  const bottomBar = document.getElementById("bottom-bar");

  // Open and close menu
  menuBtn?.addEventListener("click", () => {
    const isOpen = !mobileMenu.classList.contains("hidden");

    mobileMenu.classList.toggle("hidden");

    /* Initially, mobileMenu contains "hidden", so isOpen = false.
  On the first click, the else statement runs and opens the menu with the X animation.
  On the second click, isOpen = true, so the if statement runs and closes the menu. */

    // Change hamburger icon
    if (isOpen) {
      topBar.classList.remove("top-[7px]", "rotate-45");
      topBar.classList.add("top-0");

      middleBar.classList.remove("opacity-0");

      bottomBar.classList.remove("top-[7px]", "-rotate-45");
      bottomBar.classList.add("top-[14px]");
    } else {
      topBar.classList.remove("top-0");
      topBar.classList.add("top-[7px]", "rotate-45");

      middleBar.classList.add("opacity-0");

      bottomBar.classList.remove("top-[14px]");
      bottomBar.classList.add("top-[7px]", "-rotate-45");
    }
  });

  // Close menu when clicking a link
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
    });
  });
}
