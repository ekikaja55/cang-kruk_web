let watchlistButtons;
let watchlist = [];
const key = "user_watchlist";

document.addEventListener("DOMContentLoaded", () => {
  loadWatchlist();

  watchlistButtons = document.querySelectorAll(".btn-watchlist");

  if (watchlistButtons.length > 0) {
    watchlistButtons.forEach((button) => {
      updateButtonState(button);

      button.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        handleWatchlistToggle(button);
      });
    });
  }
});

function loadWatchlist() {
  const stored = localStorage.getItem(key);
  if (stored) {
    try {
      watchlist = JSON.parse(stored);
    } catch (e) {
      watchlist = [];
    }
  }
}

function saveWatchlist() {
  localStorage.setItem(key, JSON.stringify(watchlist));
}

function isInWatchlist(filmTitle) {
  return watchlist.some((item) => item.title === filmTitle);
}

function handleWatchlistToggle(button) {
  try {
    const filmData = JSON.parse(button.getAttribute("data-film"));

    if (isInWatchlist(filmData.title)) {
      removeFromWatchlist(filmData.title);
      showNotification(
        `Berhasi Menghapusl "${filmData.title}" dari watchlist`,
        "remove"
      );
    } else {
      addToWatchlist(filmData);
      showNotification(
        `Berhasil Menambahkan "${filmData.title}" ke watchlist`,
        "add"
      );
    }

    updateButtonState(button);

    window.dispatchEvent(new Event("watchlistUpdated"));
  } catch (e) {
    console.error("Error parsing film data:", e);
  }
}

function addToWatchlist(filmData) {
  const newItem = {
    id: Date.now(),
    title: filmData.title,
    year: filmData.year || "",
    image: filmData.image || "",
    addedAt: new Date().toISOString(),
  };

  watchlist.unshift(newItem);
  saveWatchlist();
}

function removeFromWatchlist(filmTitle) {
  watchlist = watchlist.filter((item) => item.title !== filmTitle);
  saveWatchlist();
}

function removeFromWatchlistById(id) {
  watchlist = watchlist.filter((item) => item.id !== id);
  saveWatchlist();
  window.dispatchEvent(new Event("watchlistUpdated"));
}

function clearWatchlist() {
  if (confirm("Anda Yakin Hapus Seluruh Isi Watchlist Anda?")) {
    watchlist = [];
    saveWatchlist();
    window.dispatchEvent(new Event("watchlistUpdated"));
    showNotification("Berhasil Mengosongkan Watchlist", "remove");
  }
}

function updateButtonState(button) {
  const filmData = JSON.parse(button.getAttribute("data-film"));
  const svg = button.querySelector("svg path");

  if (isInWatchlist(filmData.title)) {
    svg.setAttribute("fill", "gold");
    svg.setAttribute("stroke", "gold");
    button.classList.add("active");
  } else {
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "white");
    button.classList.remove("active");
  }
}

function showNotification(message, type) {
  const oldNotification = document.querySelector(".watchlist-notification");
  if (oldNotification) {
    oldNotification.remove();
  }

  const notification = document.createElement("div");
  notification.className = `watchlist-notification ${type}`;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.classList.add("show");
  }, 10);

  setTimeout(() => {
    notification.classList.remove("show");
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

function getWatchlist() {
  loadWatchlist();
  return watchlist;
}

window.WatchlistManager = {
  getWatchlist,
  removeFromWatchlistById,
  clearWatchlist,
  isInWatchlist,
};
