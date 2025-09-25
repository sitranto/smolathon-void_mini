
using AutoMapper;

namespace TrafficProcessingApi.Web.Extensions;

public static class DependencyInjection
{
    public static IServiceCollection RegisterAutoMapper(this IServiceCollection services)
    {
        services.AddSingleton<IMapper>(provider =>
        {
            var profiles = provider.GetServices<Profile>().ToList();
        
            var config = new MapperConfiguration(cfg =>
            {
                foreach (var profile in profiles)
                {
                    cfg.AddProfile(profile); // ✅ Эта перегрузка принимает экземпляр Profile
                }
            });

            return config.CreateMapper();
        });
        
        return services;
    }
}