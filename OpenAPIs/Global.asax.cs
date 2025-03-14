using System.Web.Http;
using System.Web.Routing;

public class Global : System.Web.HttpApplication
{
    protected void Application_Start()
    {
        GlobalConfiguration.Configure(WebApiConfig.Register);
        RouteTable.Routes.IgnoreRoute("{resource}.html/{*pathInfo}", new { resource = @".*" }); // Serve .html files
    }
}