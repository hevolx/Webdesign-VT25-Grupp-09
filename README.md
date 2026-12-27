# Studentrecipe

Studentrecipe is a website with simple and cost-effective recipes for students and anyone else short on time and money. Every recipe shows how long it takes and how expensive it is, the ingredient amounts scale to the number of people you cook for, and you can like recipes to collect them on a favorites page. The project was made by Group 9 in the course Web Design (VT25).

## Motivation

The site is a school project in the course Web Design, spring term 2025. The goal was to design and build a website with HTML and CSS through an iterative, user-centered process, grounded in the course literature: Robbins (2018), *Learning Web Design*, and Nielsen & Loranger (2006), *Prioritizing Web Usability*.

The theme came from a real student problem: deciding what to cook when both time and money are limited. The main target group is adult students, followed by families, young adults and others with a limited budget. Most of them are expected to visit from their phones, so the site was designed mobile-first.

The work included personas, lo-fi wireframes, think-aloud tests with real users and a heuristic evaluation based on Nielsen's ten usability heuristics. The full process is documented in our report, [Webbdesign-Studentrecipe.pdf](Webbdesign-Studentrecipe.pdf).

The group was international: alongside the Swedish students, Gwendal Josse, an exchange student from France, was part of the team.

**Group 9:** Sam Airey, Love Holmgren, Charlie Löfving, James Wangson, Habib Ahmadjabdarghi and Gwendal Josse.

## Features

- **Recipe overview** with all recipes as cards showing title, cooking time and a cost rating (1–5 dollar signs)
- **Categories:** Breakfast and Meals (main meals), each with its own page
- **Recipe pages** with description, ingredients and step-by-step instructions
- **Portion scaling:** choose the number of people and the ingredient amounts are recalculated
- **Like recipes** by clicking the heart on a recipe card; likes are saved in the browser (`localStorage`)
- **Favorites page** listing all liked recipes
- **Featured recipes** section on the home page and on recipe pages
- **Contact page** with contact details and a contact form (front end only, the form is not sent anywhere)
- **Responsive design** with a hamburger menu on mobile, and a one-, two- or three-column grid depending on screen width
- **Shared header, navigation and footer**, loaded into each page with JavaScript as reusable templates
- **Recipe search via API (unfinished):** an ASP.NET Web API endpoint that proxies the API Ninjas Recipe API. It was never made to work; see [API reference](#api-reference)

## Tech/framework used

**Built with:**

- HTML5
- CSS3 (Grid, Flexbox, media queries)
- JavaScript (ES2017+, vanilla, no framework): `async`/`await`, `fetch`, `localStorage`
- C# on .NET Framework 4.7.2 (API part only)
- ASP.NET Web API 5.3.0 (`Microsoft.AspNet.WebApi`)
- Microsoft.AspNet.WebApi.Client 6.0.0
- Newtonsoft.Json 13.0.1
- OpenAPI 3.0 specification for the external API Ninjas Recipe API ([OpenAPIs/recipe-api.json](OpenAPIs/recipe-api.json))

**Tested with:**

- No automated tests. The site was evaluated with think-aloud user tests and a heuristic evaluation, described in the [report](Webbdesign-Studentrecipe.pdf).

## Code style

- No linter or formatter is configured.
- CSS and JavaScript are divided into named sections with `/*#region ... */` comments.
- Shared HTML fragments (header, navigation, footer, featured recipes) live in [assets/html/](assets/html/) and are inserted into elements whose id ends in `-placeholder`.
- Recent commits follow [Conventional Commits](https://www.conventionalcommits.org/) (`feat:`, `fix:`, `docs:`).

## Installation

The website itself is static. Because it uses absolute paths (for example `/recipes.html` and `/images/...`), it must be served from the root of a web server. Opening the files directly in the browser (`file://`) does not work.

### Option A – static site only (any OS)

1. Clone the repository:
   ```bash
   git clone https://github.com/hevolx/Webdesign-VT25-Grupp-09.git
   cd Webdesign-VT25-Grupp-09
   ```
2. Start a local web server in the project root, for example:
   ```bash
   python3 -m http.server 8000
   ```
3. Open http://localhost:8000/index.html.

Everything except the API search works in this mode.

### Option B – with the ASP.NET Web API (Windows)

1. Clone the repository as above.
2. Open [Group9-StudentRecipe.sln](Group9-StudentRecipe.sln) in Visual Studio with the *ASP.NET and web development* workload installed.
3. Right-click the solution and choose **Restore NuGet Packages**.
4. Add an API Ninjas key as `ApiNinjasKey` under `<appSettings>` in [Web.config](Web.config) (see [Configuration](#environment-variables)).
5. Press **F5** to run the site in IIS Express.

## Usage examples

| Page | Path |
| --- | --- |
| Home | `/index.html` |
| All recipes | `/recipes.html` |
| Breakfast | `/recipes/breakfast.html` |
| Meals | `/recipes/main-meal.html` |
| Favorites | `/recipes/favorites.html` |
| A recipe | `/recipes/main-meal/pasta-carbonara.html` |
| Contact | `/contact.html` |

A typical user flow:

1. Open the home page and choose **Recipes** in the menu, or click **View Recipe** on a featured recipe.
2. Browse the recipe cards and compare cooking time and cost (dollar signs).
3. Click the **heart** on a card to like the recipe without leaving the page.
4. Click the card to open the recipe, and change the number of people to scale the ingredient amounts.
5. Go to **Recipes → Favorites** to see all liked recipes. Click a heart there to remove the recipe from the list.

## API reference

The API was never made to work. After talking with our supervisor we were told this was not a problem for the course (see the comment in [OpenAPIs/WebApiConfig.cs](OpenAPIs/WebApiConfig.cs)). The static site handles the missing API without breaking. Routes follow the template `api/{controller}/{action}/{id}`.

| Method | Path | Auth | Description |
| --- | --- | --- | --- |
| `GET` | `/api/recipes/search?query={text}` | None (the server sends the API Ninjas key) | Searches recipes through the external API Ninjas Recipe API. Returns `400` if `query` is missing, and `500` if the external API fails. |

Implemented in [Controller/RecipesController.cs](Controller/RecipesController.cs). The client for the external API is generated from [OpenAPIs/recipe-api.json](OpenAPIs/recipe-api.json).

## Environment variables

The static site uses no environment variables or configuration. The API part reads one setting from `<appSettings>` in [Web.config](Web.config):

| Name | Required | Description |
| --- | --- | --- |
| `ApiNinjasKey` | Only for the API search | API key for the API Ninjas Recipe API, sent as the `X-Api-Key` header |

## License

No license is specified for this project.
