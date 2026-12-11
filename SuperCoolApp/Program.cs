using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;

namespace SuperCoolApp
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);
            builder.Services.AddControllers();
            var app = builder.Build();

            app.UseDefaultFiles();
            app.UseStaticFiles();
            app.MapControllers();
            app.MapFallback(async context =>
            {
                var index = app.Environment.WebRootFileProvider.GetFileInfo("index.html");
                if (!index.Exists || context.Request.Path.StartsWithSegments("/api") ||
                    (!HttpMethods.IsGet(context.Request.Method) &&
                     !HttpMethods.IsHead(context.Request.Method)))
                {
                    context.Response.StatusCode = StatusCodes.Status404NotFound;
                    return;
                }

                context.Response.ContentType = "text/html";
                context.Response.ContentLength = index.Length;
                if (!HttpMethods.IsHead(context.Request.Method))
                    await context.Response.SendFileAsync(index);
            });

            app.Run();
        }
    }
}
