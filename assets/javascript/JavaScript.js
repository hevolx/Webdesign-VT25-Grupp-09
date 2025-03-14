// OLD CODE, KEEP IT FOR REFERENCE. MAYBE GONNA USE LATER
//const navLinks = document.querySelectorAll('.dashboard-navbar li');

//// Navigation link active state
//navLinks.forEach(link => {
//    link.addEventListener('click', (e) => {
//        // Remove active class from all items
//        navLinks.forEach(item => item.classList.remove('active'));
//        // Add active class to clicked item
//        e.currentTarget.classList.add('active');
//    });
//});

//// Get the current page path
//const currentPath = window.location.pathname.split('/').pop();

//// Select all navigation links in header and navbar
//const navLinks = document.querySelectorAll('.header-nav-links a, .nav-links a');

//navLinks.forEach(link => {
//    // Get the href attribute of each link
//    const linkPath = link.getAttribute('href');

//    // Compare the current path with the link's href
//    if (linkPath === currentPath) {
//        // Add 'active' class to the parent <li> element
//        link.parentElement.classList.add('active');
//    } else {
//        // Remove 'active' class if it's there
//        link.parentElement.classList.remove('active');
//    }
//});

/*#region "OPENAPI Recipes"*/
document.addEventListener('DOMContentLoaded', async () => {
    await includeHTML();

    // Example: Fetch recipes from the API
    async function fetchRecipes(query) {
        try {
            // Use a relative URL to match your project's base URL
            const response = await fetch(`/api/recipes/search?query=${encodeURIComponent(query)}`);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            const recipes = await response.json();
            displayRecipes(recipes);
        } catch (error) {
            console.error('Error fetching recipes:', error);
        }
    }

    function displayRecipes(recipes) {
        const recipesContainer = document.getElementById('recipes-container');
        recipesContainer.innerHTML = '';
        recipes.forEach(recipe => {
            const recipeElement = document.createElement('div');
            recipeElement.className = 'recipe';
            recipeElement.innerHTML = `
                <h3>${recipe.title}</h3>
                <p><strong>Ingredients:</strong> ${recipe.ingredients}</p>
                <p><strong>Servings:</strong> ${recipe.servings}</p>
                <p><strong>Instructions:</strong> ${recipe.instructions}</p>
            `;
            recipesContainer.appendChild(recipeElement);
        });
    }

    // Check if the current page is recipes.html
    if (window.location.pathname.endsWith('recipes.html')) {
        // Example usage: Fetch recipes for 'chicken'
        fetchRecipes('chicken');
    }
    /*#endregion*/

    /*Hamburger menu, open and close*/
    // Toggle navigation menu
    const resizeBtn = document.getElementById('resize');
    const body = document.body;

    resizeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        body.classList.toggle('nav-expanded'); // Öppnar/stänger hamburgarmenyn
    });
    /*#endregion*/

    /*#region "Toggle heart icons (like a bookmark feature)"*/
    // Heart icon toggle
    const heartIcons = document.querySelectorAll('.mosaic-block-header img');
    heartIcons.forEach(icon => {

        // Add click event listener
        icon.addEventListener('click', () => {
            // Toggle the 'active' class
            icon.classList.toggle('active');
        });
    });
    /*#endregion*/

    /*#region "Include HTML files, using them like a template"*/
    function includeHTML() {
        const includes = document.querySelectorAll('[id$="-placeholder"]');

        const fetchPromises = Array.from(includes).map((el) => {
            const id = el.id;
            let file = '';

            switch (id) {
                case 'headernav-main-placeholder':
                    file = '/assets/html/headernav-main.html';
                    break;
                case 'headernav-recipes-placeholder':
                    file = '/assets/html/headernav-recipes.html';
                    break;
                case 'headernav-recipes-mainmeal-placeholder':
                    file = '/assets/html/headernav-recipes-mainmeal.html';
                    break;
                case 'headernav-recipes-breakfast-placeholder':
                    file = '/assets/html/headernav-recipes-breakfast.html';
                    break;
                case 'footer-placeholder':
                    file = '/assets/html/footer.html';
                    break;
                case 'featured-recipes-homepage-placeholder':
                    file = '/assets/html/featured-recipes-homepage.html';
                    break;
                case 'featured-recipes-specific-placeholder':
                    file = '/assets/html/featured-recipes-specific.html';
                    break;
                default:
                    return Promise.resolve();
            }

            return fetch(file)
                .then(response => {
                    if (response.ok) return response.text();
                    else return `<div>Error loading ${file}: ${response.statusText}</div>`;
                })
                .then(content => {
                    el.outerHTML = content;
                })
                .catch(error => {
                    el.outerHTML = `<div>Error loading ${file}: ${error.message}</div>`;
                });
        });

        return Promise.all(fetchPromises).then(() => {
            markActiveLink();
        });
    }
    /*#endregion*/

    /*#region "Display with dot where the user is on the website"*/
    function markActiveLink() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.header-nav-links a, .nav-links a');

        navLinks.forEach(link => {
            // Använd data-path om det finns, annars omvandla href till absolut sökväg
            const linkPath = link.getAttribute('data-path') || new URL(link.href, window.location.origin).pathname;

            // Ta bort 'active' från alla länkar först
            link.parentElement.classList.remove('active');

            // Markera länken som aktiv om linkPath matchar currentPath
            if (linkPath === currentPath) {
                link.parentElement.classList.add('active');
            }

            // Särskild regel för "Recipes"-länken på undersidor
            if (link.getAttribute('href').includes('recipes.html') && currentPath.startsWith('/recipes/')) {
                link.parentElement.classList.add('active');
            }
        });
    }
    /*#endregion*/

    /*#region "Ingredient quantity"*/
    document.addEventListener('DOMContentLoaded', function () {
        const defaultNumPeople = document.getElementById('num-people').value;
        updateIngredientQuantities(defaultNumPeople);
    });

    document.getElementById('num-people').addEventListener('input', function () {
        const numPeople = this.value;
        updateIngredientQuantities(numPeople);
    });
    function updateIngredientQuantities(numPeople) {
        const ingredients = document.querySelectorAll('#ingredients-list li[data-base-quantity]');

        ingredients.forEach(ingredient => {
            const baseQuantity = parseFloat(ingredient.getAttribute('data-base-quantity'));
            const newQuantity = (baseQuantity / 4) * numPeople;

            let unitAndOptional = ingredient.textContent.match(/[a-zA-Z()]+/g).join(' ');

            ingredient.textContent = `${newQuantity} ${unitAndOptional}`;
        });
    }
});
/*#endregion*/