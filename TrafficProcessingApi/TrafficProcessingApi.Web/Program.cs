using System.Xml.Linq;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;
using TrafficProcessingApi.Analytics.Context;
using TrafficProcessingApi.Analytics.Web;
using TrafficProcessingApi.Auth.Context;
using TrafficProcessingApi.Auth.Web;
using TrafficProcessingApi.Common.Context;
using TrafficProcessingApi.Common.Context.Extensions;
using TrafficProcessingApi.Common.Mvc;
using TrafficProcessingApi.ContentManager.Context;
using TrafficProcessingApi.ContentManager.Web;
using TrafficProcessingApi.Web.Extensions;

#pragma warning disable CS1591 // Missing XML comment for publicly visible type or member

namespace TrafficProcessingApi.Web;

public class Program
{
    public static async Task Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);
        var authDbConnectionString = builder.Configuration.GetConnectionString("AuthDbConnection")!;
        var cmsDbConnectionString = builder.Configuration.GetConnectionString("CmsDbConnection")!;
        var analyticsDbConnectionString = builder.Configuration.GetConnectionString("AnalyticsDbConnection")!;

        if (args.Contains("--migrate"))
        {
            Console.WriteLine("Выполнение миграций");
            DbContextBase[] contextList =
            [
                new AuthDbContext(BuildOptions<AuthDbContext>(authDbConnectionString)),
                new ContentManagerDbContext(BuildOptions<ContentManagerDbContext>(cmsDbConnectionString)),
                new AnalyticsDbContext(BuildOptions<AnalyticsDbContext>(analyticsDbConnectionString))
            ];

            foreach (var context in contextList)
            {
                await context.MigrateAsync();
            }
            
            Console.WriteLine("Выполнено!");
            return;
        }
        
        builder.Services.AddContext<AuthDbContext>(authDbConnectionString);
        builder.Services.AddContext<ContentManagerDbContext>(cmsDbConnectionString);
        builder.Services.AddContext<AnalyticsDbContext>(analyticsDbConnectionString);

        builder.Services.ConfigureAuth(builder.Configuration);
        builder.Services.ConfigureCms();
        builder.Services.ConfigureAnalytics();
        builder.Services.AddCommon();
        builder.Services.RegisterAutoMapper();
        builder.Services.AddSwaggerGen(options =>
        {
            options.AddSecurityDefinition(JwtBearerDefaults.AuthenticationScheme,
                new()
                {
                    Name = "Authorization",
                    Type = SecuritySchemeType.Http,
                    Scheme = JwtBearerDefaults.AuthenticationScheme,
                    BearerFormat = "JWT",
                    In = ParameterLocation.Header,
                    Description =
                        "Заголовок авторизации JWT с использованием схемы Bearer. \r\n\r\n Введите ваш токен в текстовое поле ниже.\r\n\r\nПример: \"eyJhbGciOiJI**********Eomy5nEqws\"",
                });

            options.AddSecurityRequirement(new()
            {
                {
                    new()
                    {
                        Reference = new()
                            { Type = ReferenceType.SecurityScheme, Id = JwtBearerDefaults.AuthenticationScheme, },
                        Scheme = "oauth2",
                        Name = JwtBearerDefaults.AuthenticationScheme,
                        In = ParameterLocation.Header,
                    },
                    Array.Empty<string>()
                }
            });

            var dir = new DirectoryInfo(AppContext.BaseDirectory);
            foreach (var fi in dir.EnumerateFiles("*.xml"))
            {
                var doc = XDocument.Load(fi.FullName);
                options.IncludeXmlComments(() => new(doc.CreateReader()), true);
            }
        });
        
        builder.Services.AddCors(options =>
        {
            var section = builder.Configuration.GetSection("CorsPolicyOrigins");
            var origins = section.Get<string[]>() ?? [];
            options.AddPolicy("debugPolicy", config =>
            {
                config.WithOrigins(origins)
                    .SetIsOriginAllowed(_ => true)
                    .AllowAnyMethod()
                    .AllowAnyHeader()
                    .AllowCredentials();
            });
        });

        builder.Services.AddControllers(opts =>
        {
            opts.Filters.Add<AuthExceptionFilter>();
            opts.Filters.Add<ContentManagerExceptionFilter>();
            opts.Filters.Add<AnalyticsExceptionFilter>();
        });
        builder.Services.AddEndpointsApiExplorer();
        builder.Services.AddSwaggerGen();

        var app = builder.Build();

        app.Use(async (context, next) =>
        {
            Console.WriteLine($"Request from {context.Request.Host}");
            await next();
        });

        // Configure the HTTP request pipeline.
        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
            app.UseCors("debugPolicy");
        }

        //app.UseHttpsRedirection();
        app.MapControllers();

        app.Run();
    }

    private static DbContextOptions<T> BuildOptions<T>(string connectionString) where T : DbContextBase 
        => new DbContextOptionsBuilder<T>().UseNpgsql(connectionString).Options;
}