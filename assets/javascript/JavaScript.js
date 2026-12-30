// Site root (works both at domain root and under a subpath, e.g. /projects/x/)
// The script lives in assets/javascript/, so the root is two levels up.
const SITE_ROOT = new URL('../../', document.currentScript.src);

// Placeholder id -> HTML fragment to include
const INCLUDE_FILES = {
    'headernav-main-placeholder': 'assets/html/headernav-main.html',
    'headernav-recipes-placeholder': 'assets/html/headernav-recipes.html',
    'headernav-recipes-mainmeal-placeholder': 'assets/html/headernav-recipes-mainmeal.html',
    'headernav-recipes-breakfast-placeholder': 'assets/html/headernav-recipes-breakfast.html',
    'footer-placeholder': 'assets/html/footer.html',
    'featured-recipes-homepage-placeholder': 'assets/html/featured-recipes-homepage.html',
    'featured-recipes-specific-placeholder': 'assets/html/featured-recipes-specific.html',
};
const INCLUDE_CACHE_PREFIX = 'include:';

// Fragments fetched on an earlier page are cached for the tab's session. Insert
// them right away (before first paint) so header/footer don't pop in on every
// navigation. Only uncached placeholders are left for includeHTML() to fetch.
document.querySelectorAll('[id$="-placeholder"]').forEach(el => {
    const file = INCLUDE_FILES[el.id];
    let cached = null;
    try { cached = file && sessionStorage.getItem(INCLUDE_CACHE_PREFIX + file); } catch { /* storage blocked */ }
    if (cached) el.outerHTML = cached;
});

document.addEventListener('DOMContentLoaded', async () => {
    await includeHTML();

    // Example: Fetch recipes from the API
    async function fetchRecipes(query) {
        try {
            // Resolve against the site root so it works under a subpath
            const response = await fetch(new URL(`api/recipes/search?query=${encodeURIComponent(query)}`, SITE_ROOT));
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

    /*Hamburger menu, open and close*/
    // Toggle navigation menu
    const resizeBtn = document.getElementById('resize');
    const body = document.body;

    resizeBtn.addEventListener('click', function (e) {
        e.preventDefault();
        body.classList.toggle('nav-expanded'); // Öppnar/stänger hamburgarmenyn
    });

    /*#region "Toggle heart icons (like a bookmark feature)"*/
    // Liked recipes are stored in localStorage as a list of recipe paths
    const FAVORITES_KEY = 'favoriteRecipes';

    function getFavorites() {
        try {
            return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
        } catch {
            return [];
        }
    }

    function saveFavorites(favorites) {
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    }

    function initHeartIcons(root = document, onToggle) {
        const heartIcons = root.querySelectorAll('.mosaic-block-header img');
        heartIcons.forEach(icon => {
            const card = icon.closest('a.mosaic-block');
            if (!card) return;
            const recipePath = new URL(card.href, window.location.origin).pathname;

            // Show saved state
            icon.classList.toggle('active', getFavorites().includes(recipePath));

            icon.addEventListener('click', (e) => {
                // Only like/unlike, do not follow the recipe link
                e.preventDefault();
                e.stopPropagation();

                const isLiked = icon.classList.toggle('active');
                const favorites = getFavorites().filter(path => path !== recipePath);
                if (isLiked) favorites.push(recipePath);
                saveFavorites(favorites);

                if (onToggle) onToggle(card, isLiked);
            });
        });
    }

    initHeartIcons();
    /*#endregion*/

    /*#region "Favorites page"*/
    async function renderFavorites() {
        const container = document.getElementById('favorites-container');
        if (!container) return;
        const emptyMessage = document.getElementById('favorites-empty');

        const updateEmptyState = () => {
            emptyMessage.hidden = container.children.length > 0;
        };

        const favorites = getFavorites();
        if (favorites.length > 0) {
            try {
                // recipes.html holds all recipe cards, reuse them instead of duplicating
                const baseUrl = new URL('recipes.html', SITE_ROOT);
                const response = await fetch(baseUrl);
                if (!response.ok) throw new Error(response.statusText);
                const recipesPage = new DOMParser().parseFromString(await response.text(), 'text/html');

                recipesPage.querySelectorAll('a.mosaic-block').forEach(card => {
                    const recipePath = new URL(card.getAttribute('href'), baseUrl).pathname;
                    if (!favorites.includes(recipePath)) return;

                    // Make image paths absolute so they work from /recipes/
                    card.querySelectorAll('img').forEach(img => {
                        img.src = new URL(img.getAttribute('src'), baseUrl).pathname;
                    });
                    container.appendChild(document.importNode(card, true));
                });
            } catch (error) {
                console.error('Error loading favorite recipes:', error);
            }
        }

        // Unliking a recipe removes it from the favorites list
        initHeartIcons(container, (card, isLiked) => {
            if (!isLiked) {
                card.remove();
                updateEmptyState();
            }
        });
        updateEmptyState();
    }

    renderFavorites();
    /*#endregion*/

    /*#region "Include HTML files, using them like a template"*/
    function includeHTML() {
        const includes = document.querySelectorAll('[id$="-placeholder"]');

        const fetchPromises = Array.from(includes).map((el) => {
            const id = el.id;
            const file = INCLUDE_FILES[id];
            if (!file) return Promise.resolve();

            return fetch(new URL(file, SITE_ROOT))
                .then(response => {
                    if (!response.ok) return `<div>Error loading ${file}: ${response.statusText}</div>`;
                    return response.text().then(text => {
                        try { sessionStorage.setItem(INCLUDE_CACHE_PREFIX + file, text); } catch { /* storage full/blocked */ }
                        return text;
                    });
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
        // Path relative to the site root, e.g. "/recipes/breakfast.html"
        let currentPath = '/' + window.location.pathname.slice(SITE_ROOT.pathname.length);
        if (currentPath === '/') currentPath = '/index.html';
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

    // Only recipe pages have the portion input
    document.getElementById('num-people')?.addEventListener('input', function () {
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