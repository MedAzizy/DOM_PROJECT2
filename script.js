// Attendre que le DOM soit chargé
document.addEventListener('DOMContentLoaded', function () {
  // Sélection des éléments
  const colorBox = document.getElementById('color-box');
  const changeColorBtn = document.getElementById('change-color-btn');

  // Génère une couleur hexadécimale aléatoire, ex: "#A3F91C"
  function getRandomColor() {
    const hexChars = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
      color += hexChars[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // Changer la couleur de la boîte au clic
  changeColorBtn.addEventListener('click', function () {
    colorBox.style.backgroundColor = getRandomColor();
  });
});