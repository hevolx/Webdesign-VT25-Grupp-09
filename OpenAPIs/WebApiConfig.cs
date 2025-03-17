using System.Web.Http;


/// <summary>
/// VIKTIGT: Vi fick aldrig API:et att fungera, men efter samtal med vår handledare (Malin)
/// så fick vi reda på att det inte var något problem.
/// </summary>


public static class WebApiConfig
{
    public static void Register(HttpConfiguration config)
    {
        config.MapHttpAttributeRoutes();
        config.Routes.MapHttpRoute(
            name: "DefaultApi",
            routeTemplate: "api/{controller}/{action}/{id}",
            defaults: new { id = RouteParameter.Optional }
        );
    }
}