let seasonHeaders;
let seasonItems;

document.addEventListener("DOMContentLoaded", () => {
  seasonHeaders = document.querySelectorAll(".season-header");
  seasonItems = document.querySelectorAll(".season-item");

  if (seasonHeaders.length === 0) {
    return;
  }

  seasonHeaders.forEach((header) => {
    header.addEventListener("click", function () {
      const seasonItem = this.closest(".season-item");
      const episodesList = seasonItem.querySelector(".episodes-list");
      const isActive = seasonItem.classList.contains("active");

      seasonItems.forEach((item) => {
        if (item !== seasonItem && item.classList.contains("active")) {
          item.classList.remove("active");
          item.querySelector(".episodes-list").style.maxHeight = "0px";
        }
      });

      if (isActive) {
        seasonItem.classList.remove("active");
        episodesList.style.maxHeight = "0px";
      } else {
        seasonItem.classList.add("active");

        const episodeItems = episodesList.querySelectorAll(".episode-item");
        episodeItems.forEach((item) => {
          item.style.animation = "none";
          item.offsetHeight;
          item.style.animation = "";
        });

        episodesList.style.maxHeight = episodesList.scrollHeight + "px";

        setTimeout(() => {
          seasonItem.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
        }, 100);
      }
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      seasonItems.forEach((item) => {
        item.classList.remove("active");
        item.querySelector(".episodes-list").style.maxHeight = "0px";
      });
    }

    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      const currentFocus = document.activeElement;
      const headersArray = Array.from(seasonHeaders);
      const currentIndex = headersArray.indexOf(currentFocus);

      if (currentIndex !== -1) {
        event.preventDefault();
        let nextIndex;

        if (event.key === "ArrowDown") {
          nextIndex = (currentIndex + 1) % headersArray.length;
        } else {
          nextIndex =
            currentIndex - 1 < 0 ? headersArray.length - 1 : currentIndex - 1;
        }

        headersArray[nextIndex].focus();
      }
    }
  });

  seasonHeaders[2]?.click();
});
