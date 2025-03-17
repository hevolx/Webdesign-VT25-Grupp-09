using Group9_StudentRecipe;
using System.Net.Http;
using System.Threading.Tasks;
using System.Web.Http;

namespace YourNamespace.Controllers
{
    public class RecipesController : ApiController
    {
        private static readonly HttpClient _httpClient = new HttpClient();
        private readonly Client _recipeClient;

        public RecipesController()
        {
            _recipeClient = new Client(_httpClient);
        }

        [HttpGet]
        [ActionName("Search")]
        public async Task<IHttpActionResult> Search(string query)
        {
            if (string.IsNullOrEmpty(query))
            {
                return BadRequest("Query parameter is required.");
            }

            try
            {
                var apiKey = System.Configuration.ConfigurationManager.AppSettings["ApiNinjasKey"];
                var recipes = await _recipeClient.RecipeAsync(query, apiKey);
                return Ok(recipes);
            }
            catch (ApiException ex)
            {
                return InternalServerError(ex);
            }
        }
    }
}