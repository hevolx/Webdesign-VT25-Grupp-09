// navbar.js
document.addEventListener("DOMContentLoaded", function () {
    const navbarContainer = document.getElementById('navbar-container');
    navbarContainer.innerHTML = `
    <nav class="navbar">
      <!-- Hidden checkbox to toggle menu -->
      <input type="checkbox" id="menu-toggle" />

      <!-- This line creates a clickable hamburger menu icon (☰) that controls a hidden checkbox (#menu-toggle)-->
      <!-- Label acts as a clickable hamburger menu -->
      <label for="menu-toggle" class="menu-icon">&#9776;</label>

      <!-- Navigation Links -->
      <ul class="nav-links">
        <li><a href="index.html" class="dynamic-link">Home</a></li>
        <li class="dropdown">
          <a href="#" class="dynamic-link">Recipes</a>
          <ul class="dropdown-content">
            <li><a href="categories_homepage/popular.html" class="dynamic-link">Popular</a></li>
            <li>
              <a href="categories_homepage/budget_friendly.html" class="dynamic-link"
                >Budget-Friendly</a
              >
            </li>
            <li><a href="categories_homepage/fast.html" class="dynamic-link">Fast</a></li>
            <li><a href="categories_homepage/healthy.html" class="dynamic-link">Healthy</a></li>
            <li><a href="categories_homepage/one_pot.html" class="dynamic-link">One Pot</a></li>
            <li>
              <a href="categories_homepage/vegetarian.html" class="dynamic-link">Vegetarian</a>
            </li>
            <li><a href="categories_homepage/meal_prep.html" class="dynamic-link">Meal Prep</a></li>
            <li><a href="categories_homepage/other.html" class="dynamic-link">Other</a></li>
          </ul>
        </li>
        <li><a href="about.html" class="dynamic-link">About</a></li>
        <li><a href="contact.html" class="dynamic-link">Contact</a></li>
      </ul>
    </nav>
    `;
  });
