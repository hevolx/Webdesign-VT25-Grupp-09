document.addEventListener("DOMContentLoaded", function () {
    const dynamicLinks = document.querySelectorAll('.dynamic-link');
    const currentPath = window.location.pathname;

    dynamicLinks.forEach(function (link) {
      // Vérifiez si le chemin actuel contient "recipes" ou "categories_homepage"
      if (currentPath.includes('/recipes/') || currentPath.includes('/categories_homepage/')) {
        // Ajoutez "../" au début du chemin du lien
        link.href = '../' + link.getAttribute('href');
      }
    });
  });

document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar");
  const mainContent = document.querySelector("main");
  const scrollThreshold = 80.8;

  window.addEventListener("scroll", function () {
    if ((window.scrollY > scrollThreshold) & (window.innerWidth > 800)) {
      navbar.classList.add("navbar-fixed");
      mainContent.classList.add("main-margin");
    } else {
      navbar.classList.remove("navbar-fixed");
      mainContent.classList.remove("main-margin");
    }
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const defaultNumPeople = document.getElementById('num-people').value;
  updateIngredientQuantities(defaultNumPeople);
});

document.getElementById('num-people').addEventListener('input', function() {
  const numPeople = this.value;
  updateIngredientQuantities(numPeople);
});
function updateIngredientQuantities(numPeople) {
  const ingredients = document.querySelectorAll('#ingredients-list li[data-base-quantity]');

  ingredients.forEach(ingredient => {
    const baseQuantity = parseFloat(ingredient.getAttribute('data-base-quantity'));
    const newQuantity = baseQuantity * numPeople;

    // Extraire l'unité et le texte "(Optional)"
    let unitAndOptional = ingredient.textContent.match(/[a-zA-Z()]+/g).join(' ');

    // Mettre à jour le texte de l'ingrédient
    ingredient.textContent = `${newQuantity} ${unitAndOptional}`;
  });

  // 🔥 Mise à jour du nombre de pancakes
  const pancakesPerPerson = 5; // Nombre de pancakes par personne
  const totalPancakes = numPeople * pancakesPerPerson;
  document.getElementById("pancake-count").textContent = `(${totalPancakes} pancakes)`;
}


