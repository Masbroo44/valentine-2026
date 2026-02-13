// Rotation automatique des GIFs sur la page "Yes"
const gifs = document.querySelectorAll(".gif-sequence");
let currentGif = 0;

function showOnlyCurrentGif() {
  gifs.forEach((gif, index) => {
    gif.style.display = index === currentGif ? "block" : "none";
  });
}

window.addEventListener("load", () => {
  if (gifs.length === 0) return;

  // Affiche le premier GIF
  showOnlyCurrentGif();

  // Change de GIF toutes les 1 seconde
  setInterval(() => {
    currentGif = (currentGif + 1) % gifs.length;
    showOnlyCurrentGif();
  }, 1000);
});
// Rotation des GIFs sur la page "Yes"
document.addEventListener("DOMContentLoaded", () => {
  const gifs = document.querySelectorAll(".gif-sequence");
  if (gifs.length === 0) return;

  let currentGif = 0;

  function showOnlyCurrentGif() {
    gifs.forEach((gif, index) => {
      gif.style.display = index === currentGif ? "block" : "none";
    });
  }

  showOnlyCurrentGif();

  setInterval(() => {
    currentGif = (currentGif + 1) % gifs.length;
    showOnlyCurrentGif();
  }, 1000);
});