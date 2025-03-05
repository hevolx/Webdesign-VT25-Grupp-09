// footer.js
document.addEventListener("DOMContentLoaded", function () {
    const footerContainer = document.getElementById('footer-container');
    footerContainer.innerHTML = `
      <footer>
        <h2><a href="#top">Go to the TOP of the page </a></h2>
        <div class="footer-container">
          <div class="footer-section">
            <h3>Let's Cook</h3>
            <ul>
              <li><a href="categories_homepage/popular.html" class="dynamic-link">Popular</a></li>
              <li><a href="categories_homepage/budget_friendly.html" class="dynamic-link">Budget-Friendly</a></li>
              <li><a href="categories_homepage/fast.html" class="dynamic-link">Fast</a></li>
              <li><a href="categories_homepage/healthy.html" class="dynamic-link">Healthy</a></li>
              <li><a href="categories_homepage/one_pot.html" class="dynamic-link">One-Pot</a></li>
              <li><a href="categories_homepage/vegetarian.html" class="dynamic-link">Vegetarian</a></li>
              <li><a href="categories_homepage/meal_prep.html" class="dynamic-link">Meal-Prep</a></li>
              <li><a href="categories_homepage/other.html" class="dynamic-link">Other</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h3>About</h3>
            <ul>
              <li><a href="about.html" class="dynamic-link">About Us</a></li>
              <li><a href="contact.html" class="dynamic-link">Contact</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2025 Student Recipe. Made with ❤️ in Borås</p>
        </div>
      </footer>
    `;
  });
