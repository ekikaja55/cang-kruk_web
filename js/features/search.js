// ==========================
// js/features/search.js
// JavaScript untuk handling search functionality
// ==========================

// Wrap dalam IIFE untuk menghindari global scope pollution
(function () {
  "use strict";

  // Data film dari CSV
  const filmsData = [
    {
      title: "Parasite",
      year: "2019",
      image: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    },
    {
      title: "Deadpool & Wolverine",
      year: "2024",
      image: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
    },
    {
      title: "Batman : The Dark Knight",
      year: "2008",
      image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    },
    {
      title: "Avengers: Endgame",
      year: "2019",
      image: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
    },
    {
      title: "Guardian Of The Galaxy Vol. 1",
      year: "2014",
      image: "https://image.tmdb.org/t/p/w500/r7vmZjiyZw9rpJMQJdXpjgiCOk9.jpg",
    },
    {
      title: "Oppenheimer",
      year: "2023",
      image:
        "https://upload.wikimedia.org/wikipedia/id/4/4a/Oppenheimer_%28film%29.jpg",
    },
    {
      title: "John Wick Chapter 4",
      year: "2023",
      image: "https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg",
    },
    {
      title: "Guardians of the Galaxy Vol. 3",
      year: "2023",
      image:
        "https://lumiere-a.akamaihd.net/v1/images/id-guardiansofthegalaxy-vol3-payoffposter_6ba5c28b.jpeg?region=0%2C0%2C600%2C900",
    },
    {
      title: "Avatar: The Way of Water",
      year: "2022",
      image: "https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg",
    },
    {
      title: "Dune",
      year: "2021",
      image:
        "https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Dune_%282021_film%29.jpg/250px-Dune_%282021_film%29.jpg",
    },
    {
      title: "The Last of Us",
      year: "2023",
      image:
        "https://m.media-amazon.com/images/M/MV5BYWI3ODJlMzktY2U5NC00ZjdlLWE1MGItNWQxZDk3NWNjN2RhXkEyXkFqcGc@._V1_.jpg",
    },
    {
      title: "Breaking Bad",
      year: "2008",
      image:
        "https://m.media-amazon.com/images/M/MV5BMzU5ZGYzNmQtMTdhYy00OGRiLTg0NmQtYjVjNzliZTg1ZGE4XkEyXkFqcGc@._V1_.jpg",
    },
    {
      title: "Wednesday",
      year: "2022",
      image:
        "https://m.media-amazon.com/images/M/MV5BMDE1NjNmZjgtZTg0OC00NjkxLWEzYzItMDNkMTc3YjgxZWQyXkEyXkFqcGc@._V1_.jpg",
    },
    {
      title: "Stranger Things",
      year: "2016",
      image:
        "https://m.media-amazon.com/images/M/MV5BMjg2NmM0MTEtYWY2Yy00NmFlLTllNTMtMjVkZjEwMGVlNzdjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    },
    {
      title: "Game of Thrones",
      year: "2011",
      image: "https://image.tmdb.org/t/p/w500/7WUHnWGx5OO145IRxPDUkQSh4C7.jpg",
    },
    {
      title: "Squid Game",
      year: "2021",
      image:
        "https://m.media-amazon.com/images/M/MV5BMDcxYjg1OTctYmUxZi00ZjhjLWIwNTMtNmI2M2Y4OTU1YWU2XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    },
    {
      title: "The Witcher",
      year: "2019",
      image:
        "https://m.media-amazon.com/images/M/MV5BZTBiNTc3MzItNDhiMS00MTQ0LWE5ZDgtNWEyOTUxMDQ2Y2MwXkEyXkFqcGc@._V1_.jpg",
    },
    {
      title: "Money Heist",
      year: "2017",
      image:
        "https://m.media-amazon.com/images/M/MV5BYmVjODRhNDAtZDU1Ni00ODc3LWIzNjMtODM5MTEwODJmMDExXkEyXkFqcGc@._V1_.jpg",
    },
    {
      title: "The Mandalorian",
      year: "2019",
      image:
        "https://m.media-amazon.com/images/M/MV5BNWNmMGU0YjktZDZhYy00Y2E3LTk0ZjEtMmU0Y2YwOGJiODUzXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    },
    {
      title: "Peaky Blinders",
      year: "2013",
      image:
        "https://m.media-amazon.com/images/M/MV5BZTQwYWNhMWEtODc2OC00NjdjLWFlMTktM2E0NTNhNGM2MWQ5XkEyXkFqcGc@._V1_.jpg",
    },
  ];

  // DOM Elements
  let searchInput;
  let searchBtn;
  let resetBtn;
  let searchResults;
  let searchResultsGrid;

  // Function untuk membuat card HTML
  function createFilmCard(film) {
    var filmDataStr = JSON.stringify({
      title: film.title,
      year: film.year,
      image: film.image,
    }).replace(/"/g, "&quot;");

    return (
      '<div class="film-card">' +
      '<div class="card-image-wrapper">' +
      '<img src="' +
      film.image +
      '" alt="' +
      film.title +
      '" class="card-image">' +
      '<div class="card-overlay">' +
      '<a href="detail_video.html" class="btn-play" aria-label="Play ' +
      film.title +
      '">' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M8 5V19L19 12L8 5Z" fill="white"></path>' +
      "</svg>" +
      "</a>" +
      '<button class="btn-watchlist" data-film="' +
      filmDataStr +
      '" aria-label="Add to watchlist">' +
      '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"></path>' +
      "</svg>" +
      "</button>" +
      "</div>" +
      "</div>" +
      '<h4 class="card-title">' +
      film.title +
      " - " +
      film.year +
      "</h4>" +
      "</div>"
    );
  }

  // Function untuk search (case-insensitive, LIKE query)
  function searchFilms(query) {
    if (!query || query.trim() === "") {
      return [];
    }

    var searchTerm = query.toLowerCase().trim();
    var results = [];

    for (var i = 0; i < filmsData.length; i++) {
      if (filmsData[i].title.toLowerCase().indexOf(searchTerm) !== -1) {
        results.push(filmsData[i]);
      }
    }

    return results;
  }

  // Function untuk display hasil search
  function displaySearchResults(results) {
    if (results.length === 0) {
      searchResultsGrid.innerHTML =
        '<div class="search-no-results">' +
        '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M21 21L16.65 16.65M19 11C19 15.4183 15.4183 19 11 19C6.58172 19 3 15.4183 3 11C3 6.58172 6.58172 3 11 3C15.4183 3 19 6.58172 19 11Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
        "</svg>" +
        "<h3>Tidak ada hasil</h3>" +
        "<p>Coba kata kunci lain</p>" +
        "</div>";
    } else {
      var cardsHTML = "";
      for (var i = 0; i < results.length; i++) {
        cardsHTML += createFilmCard(results[i]);
      }
      searchResultsGrid.innerHTML = cardsHTML;

      // Re-attach event listeners untuk watchlist buttons
      attachWatchlistListeners();
    }

    searchResults.classList.remove("hidden");
    resetBtn.classList.remove("hidden");
  }

  // Function untuk reset search
  function resetSearch() {
    searchInput.value = "";
    searchResults.classList.add("hidden");
    resetBtn.classList.add("hidden");
    searchResultsGrid.innerHTML = "";
  }

  // Function untuk handle search action
  function handleSearch() {
    var query = searchInput.value;
    var results = searchFilms(query);
    displaySearchResults(results);
  }

  // Function untuk attach watchlist listeners (jika ada fitur watchlist)
  function attachWatchlistListeners() {
    var watchlistBtns = document.querySelectorAll(
      ".search-results-grid .btn-watchlist"
    );

    for (var i = 0; i < watchlistBtns.length; i++) {
      watchlistBtns[i].addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();

        // Toggle active class
        this.classList.toggle("active");

        // Log untuk debugging (hapus jika sudah ada sistem watchlist)
        var filmData = JSON.parse(
          this.getAttribute("data-film").replace(/&quot;/g, '"')
        );
        console.log("Watchlist toggled for:", filmData.title);

        // Jika sudah ada sistem watchlist global, panggil di sini
        // Contoh: window.watchlistManager.toggle(filmData);
      });
    }
  }

  // Initialize ketika DOM ready
  function init() {
    // Get DOM elements
    searchInput = document.getElementById("searchInput");
    searchBtn = document.getElementById("searchBtn");
    resetBtn = document.getElementById("resetBtn");
    searchResults = document.getElementById("searchResults");
    searchResultsGrid = document.getElementById("searchResultsGrid");

    // Check if elements exist
    if (
      !searchInput ||
      !searchBtn ||
      !resetBtn ||
      !searchResults ||
      !searchResultsGrid
    ) {
      console.error("Search elements not found in DOM");
      return;
    }

    // Event Listeners
    searchBtn.addEventListener("click", handleSearch);
    resetBtn.addEventListener("click", resetSearch);

    searchInput.addEventListener("keypress", function (e) {
      if (e.key === "Enter" || e.keyCode === 13) {
        handleSearch();
      }
    });
  }

  // Jalankan init ketika DOM sudah ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
