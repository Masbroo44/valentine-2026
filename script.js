const messages = [
  "Tu es sûr ?",
  "Vraiment sûr ?",
  "Sure ? ...",
  "Pookie stp...",
  "S'il te plaît pense y",
  "Si tu dis non je vais être ultra triste"
];
// Gestion de la rotation des GIFs Tenor (page index)
document.addEventListener("DOMContentLoaded", () => {
  const gifs = document.querySelectorAll(".gif-sequence");
  if (gifs.length === 0) return;

  let currentGif = 0;

  function showOnlyCurrentGif() {
    gifs.forEach((gif, index) => {
      gif.style.display = index === currentGif ? "block" : "none";
    });
  }

  // On affiche le premier tout de suite
  showOnlyCurrentGif();

  // Puis on enchaîne toutes les 1s
  setInterval(() => {
    currentGif = (currentGif + 1) % gifs.length;
    showOnlyCurrentGif();
  }, 1000);
});


let messageIndex = 0;

const noButton = document.getElementById("no-button");
const yesButton = document.getElementById("yes-button");

noButton.addEventListener("click", handleNoClick);
yesButton.addEventListener("click", handleYesClick);

function handleNoClick() {
  // Textes du bouton Non
  if (messageIndex < messages.length) {
    noButton.textContent = messages[messageIndex];
    messageIndex++;
  } else {
    noButton.style.display = "none";
  }

  // Styles calculés
  const yesStyle = window.getComputedStyle(yesButton);
  const noStyle = window.getComputedStyle(noButton);

  const yesFont = parseFloat(yesStyle.fontSize);
  const yesPadY = parseFloat(yesStyle.paddingTop);
  const yesPadX = parseFloat(yesStyle.paddingLeft);

  const noFont = parseFloat(noStyle.fontSize || 0);
  const noPadY = parseFloat(noStyle.paddingTop || 0);
  const noPadX = parseFloat(noStyle.paddingLeft || 0);

  const growFactor = 1.25;  
  const shrinkFactor = 0.85;

  const maxYesFont = 60;   
  const minNoFont = 12;     

  // Agrandir Oui (sans dépasser maxYesFont)
  const newYesFont = Math.min(yesFont * growFactor, maxYesFont);
  const scaleYes = newYesFont / yesFont;

  yesButton.style.fontSize = newYesFont + "px";
  yesButton.style.padding =
    yesPadY * scaleYes + "px " + yesPadX * scaleYes + "px";

  // Rétrécir Non seulement s'il est visible et > minNoFont
  if (noButton.style.display !== "none" && noFont > 0) {
    const newNoFont = Math.max(noFont * shrinkFactor, minNoFont);
    const scaleNo = newNoFont / noFont;

    noButton.style.fontSize = newNoFont + "px";
    noButton.style.padding =
      noPadY * scaleNo + "px " + noPadX * scaleNo + "px";

    // Déplacement aléatoire du bouton Non
    const offsetX = (Math.random() - 0.5) * 240;
    const offsetY = (Math.random() - 0.5) * 140;
    noButton.style.position = "relative";
    noButton.style.left = offsetX + "px";
    noButton.style.top = offsetY + "px";
  }
}

function handleYesClick() {
  window.location.href = "yes_page.html";
}
