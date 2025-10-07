let header = null;
let nav = null;
let navActions = null;
let hamburgerBtn = null;
let menuOverlay = null;
let navLinks = null;
let originalNavActionsParent = null;
let navActionsNextSibling = null;
let resizeTimer = null;

document.addEventListener("DOMContentLoaded", () => {
  header = document.querySelector("header");
  nav = document.querySelector("nav");
  navActions = document.querySelector(".nav-actions");
  navLinks = document.querySelectorAll(".nav-links a");

  if (!header || !nav || !navActions) return;

  originalNavActionsParent = navActions.parentElement;
  navActionsNextSibling = navActions.nextElementSibling;

  createHamburgerButton();

  createMenuOverlay();

  hamburgerBtn = document.getElementById("hamburger-btn");
  menuOverlay = document.querySelector(".menu-overlay");

  bindEvents();

  handleResize();
});

function createHamburgerButton() {
  if (document.getElementById("hamburger-btn")) return;

  const btn = document.createElement("button");
  btn.id = "hamburger-btn";
  btn.setAttribute("aria-label", "Toggle Menu");
  btn.innerHTML = `
    <img id="hamburger-icon" src="assets/icons/hamburger.svg" alt="Menu Icon" />
  `;

  const logo = header.querySelector(".logo");
  if (logo) {
    logo.after(btn);
  }
}

function createMenuOverlay() {
  if (document.querySelector(".menu-overlay")) return;

  const overlay = document.createElement("div");
  overlay.className = "menu-overlay";
  document.body.appendChild(overlay);
}

function bindEvents() {
  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", toggleMenu);
  }

  if (menuOverlay) {
    menuOverlay.addEventListener("click", closeMenu);
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        closeMenu();
      }
    });
  });

  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(handleResize, 100);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isMenuOpen()) {
      closeMenu();
    }
  });
}

function setupMobileMenu() {
  if (!nav || !navActions || !originalNavActionsParent) return;

  const isMobile = window.innerWidth <= 768;
  const isNavActionsInNav = navActions.parentElement === nav;

  if (isMobile && !isNavActionsInNav) {
    nav.appendChild(navActions);
  } else if (!isMobile && isNavActionsInNav) {
    if (navActionsNextSibling) {
      originalNavActionsParent.insertBefore(navActions, navActionsNextSibling);
    } else {
      originalNavActionsParent.appendChild(navActions);
    }
  }
}

function toggleMenu() {
  if (isMenuOpen()) {
    closeMenu();
  } else {
    openMenu();
  }
}

function openMenu() {
  if (nav) nav.classList.add("active");
  if (menuOverlay) menuOverlay.classList.add("active");
  if (hamburgerBtn) hamburgerBtn.classList.add("active");
  document.body.classList.add("menu-open");
}

function closeMenu() {
  if (nav) nav.classList.remove("active");
  if (menuOverlay) menuOverlay.classList.remove("active");
  if (hamburgerBtn) hamburgerBtn.classList.remove("active");
  document.body.classList.remove("menu-open");
}

function isMenuOpen() {
  return nav && nav.classList.contains("active");
}

function handleResize() {
  setupMobileMenu();

  if (window.innerWidth > 768 && isMenuOpen()) {
    closeMenu();
  }
}
