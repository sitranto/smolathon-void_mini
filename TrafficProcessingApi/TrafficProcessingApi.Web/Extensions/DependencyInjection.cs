using AutoMapper;

namespace TrafficProcessingApi.Web.Extensions;

public static class DependencyInjection
{
    public static IServiceCollection RegisterAutoMapper(this IServiceCollection services)
    {
        services.AddSingleton<IMapper>(provider =>
        {
            var profiles = provider.GetServices<Profile>();
            var mapperConfig = new MapperConfiguration(mc =>
            {
                foreach (var profile in profiles)
                {
                    mc.AddProfile(profile);
                }
            }, null);
            var mapper = mapperConfig.CreateMapper();
            return mapper;
        });
        
        return services;
    }
}