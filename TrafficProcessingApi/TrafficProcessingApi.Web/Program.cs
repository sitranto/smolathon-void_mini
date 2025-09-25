using TrafficProcessingApi.Auth.Context;
using TrafficProcessingApi.Auth.Web;
using TrafficProcessingApi.Common.Context.Extensions;
using TrafficProcessingApi.ContentManager.Context;
using TrafficProcessingApi.ContentManager.Web;
using TrafficProcessingApi.Web.Extensions;

namespace TrafficProcessingApi.Web;

public class Program
{
    public static void Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);
        var authDbConnectionString = builder.Configuration.GetConnectionString("AuthDbConnection")!;
        var cmsDbConnectionString = builder.Configuration.GetConnectionString("CmsDbConnection")!;

        builder.Services.AddContext<AuthDbContext>(authDbConnectionString);
        builder.Services.AddContext<ContentManagerDbContext>(cmsDbConnectionString);

        builder.Services.ConfigureAuth(builder.Configuration);
        builder.Services.ConfigureCms();
        builder.Services.RegisterAutoMapper();

        builder.Services.AddControllers(opts =>
        {
            opts.Filters.Add<AuthExceptionFilter>();
            opts.Filters.Add<ContentManagerExceptionFilter>();
        });
        builder.Services.AddEndpointsApiExplorer();
        builder.Services.AddSwaggerGen();

        var app = builder.Build();

        // Configure the HTTP request pipeline.
        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
        }

        app.UseHttpsRedirection();
        app.MapControllers();

        app.Run();
    }
}