using AutoMapper;
using Microsoft.Extensions.DependencyInjection;
using TrafficProcessingApi.ContentManager.Services;

namespace TrafficProcessingApi.ContentManager.Web;

public static class DependencyInjection
{
    public static IServiceCollection ConfigureCms(this IServiceCollection services)
    {
        services.AddSingleton<Profile, CmsMapperProfile>();
        return services;
    }
}