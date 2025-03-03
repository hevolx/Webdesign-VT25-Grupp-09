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