using Microsoft.Extensions.DependencyInjection;
using TrafficProcessingApi.Common.Core.Contracts;
using TrafficProcessingApi.Common.Mvc.Implementations;

namespace TrafficProcessingApi.Common.Mvc;

public static class DependencyInjection
{
    public static IServiceCollection AddCommon(this IServiceCollection services)
    {
        services.AddHttpContextAccessor();
        services.AddScoped<IIdentityProvider, IdentityProvider>();

        return services;
    }
}