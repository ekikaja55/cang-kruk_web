document.addEventListener("DOMContentLoaded", () => {
  const loadingOverlay = document.getElementById("loading-overlay");
  setTimeout(() => {
    loadingOverlay.classList.add("fade-out");
    setTimeout(() => loadingOverlay.remove(), 600);
  }, 1000);
});
