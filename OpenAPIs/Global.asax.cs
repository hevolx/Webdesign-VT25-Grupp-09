using System.Web.Http;
using System.Web.Routing;


/// <summary>
/// VIKTIGT: Vi fick aldrig API:et att fungera, men efter samtal med vår handledare (Malin)
/// så fick vi reda på att det inte var något problem.
/// </summary>


public class Global : System.Web.HttpApplication
{
    protected void Application_Start()
    {
        GlobalConfiguration.Configure(WebApiConfig.Register);
        RouteTable.Routes.Ignore("{resource}.html/{*pathInfo}", new { resource = @".*" }); // Serve .html files
    }
}
