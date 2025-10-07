const playBtn = document.getElementById("playVideoBtn");
const video = document.getElementById("localVideo");

document.addEventListener("DOMContentLoaded", () => {
  playBtn.addEventListener("click", () => {
    video.play();
    playBtn.style.opacity = "0";
    setTimeout(() => (playBtn.style.display = "none"), 300);
  });

  video.addEventListener("pause", () => {
    playBtn.style.display = "block";
    setTimeout(() => (playBtn.style.opacity = "1"), 100);
  });

  video.addEventListener("play", () => {
    playBtn.style.opacity = "0";
    setTimeout(() => (playBtn.style.display = "none"), 300);
  });
});
