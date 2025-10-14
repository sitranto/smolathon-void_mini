using System.Text;
using AutoMapper;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.IdentityModel.Tokens;
using TrafficProcessingApi.Auth.Repositories;
using TrafficProcessingApi.Auth.Services;
using TrafficProcessingApi.Auth.Services.Contracts;
using TrafficProcessingApi.Auth.Services.Contracts.Models;
using TrafficProcessingApi.Common.Mvc.Extensions;

namespace TrafficProcessingApi.Auth.Web;

/// <summary>
/// Класс для регистрации зависимостей
/// </summary>
public static class DependencyInjection
{
    /// <summary>
    /// Зарегистрировать слайс авторизации
    /// </summary>
    public static IServiceCollection ConfigureAuth(this IServiceCollection services, IConfiguration configuration)
    {
        var settings = configuration.GetSection("JwtGeneratorOptions").Get<TokenGeneratorOptions>()!;
        services.AddSingleton(settings);
        services.AddScoped<ITokenGenerator, TokenGenerator>();

        services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme).AddJwtBearer(o =>
        {
            o.TokenValidationParameters = new()
            {
                ValidateAudience = false,
                ValidateIssuerSigningKey = true,
                ValidateLifetime = true,
                ValidateIssuer = false,
                IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(settings.Secret))
            };
        });

        services.RegisterAssemblyInterfacesAssignableTo<IAuthRepositoriesAnchor>(ServiceLifetime.Scoped);
        services.AddSingleton<Profile, AuthProfile>();
        
        return services;
    }
}