using AutoMapper;
using Microsoft.Extensions.DependencyInjection;
using TrafficProcessingApi.Common.Mvc.Extensions;
using TrafficProcessingApi.ContentManager.Repositories;
using TrafficProcessingApi.ContentManager.Services;

namespace TrafficProcessingApi.ContentManager.Web;

public static class DependencyInjection
{
    public static IServiceCollection ConfigureCms(this IServiceCollection services)
    {
        services.AddSingleton<Profile, ContentManagerServicesMapperProfile>();
        services.AddSingleton<Profile, ContentManagerWebProfile>();
        
        services.RegisterAssemblyInterfacesAssignableTo<IContentManagerServicesAnchor>(ServiceLifetime.Scoped);
        services.RegisterAssemblyInterfacesAssignableTo<IContentManagerRepositoriesAnchor>(ServiceLifetime.Scoped);
        
        return services;
    }
}