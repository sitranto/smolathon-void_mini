using AutoMapper;
using Microsoft.Extensions.DependencyInjection;
using TrafficProcessingApi.Analytics.Repositories;
using TrafficProcessingApi.Analytics.Services;
using TrafficProcessingApi.Common.Mvc.Extensions;

namespace TrafficProcessingApi.Analytics.Web;

public static class DependencyInjection
{
    public static IServiceCollection ConfigureAnalytics(this IServiceCollection services)
    {
        services.AddSingleton<Profile, AnalyticsServiceProfile>();
        services.AddSingleton<Profile, AnalyticsWebProfile>();
        
        services.RegisterAssemblyInterfacesAssignableTo<IAnalyticsServicesAnchor>(ServiceLifetime.Scoped);
        services.RegisterAssemblyInterfacesAssignableTo<IAnalyticsRepositoriesAnchor>(ServiceLifetime.Scoped);

        return services;
    }
}