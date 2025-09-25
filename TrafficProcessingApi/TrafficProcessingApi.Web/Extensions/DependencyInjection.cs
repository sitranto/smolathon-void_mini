
using AutoMapper;

namespace TrafficProcessingApi.Web.Extensions;

/// <summary>
/// Класс для регистрации зависимостей
/// </summary>
public static class DependencyInjection
{
    /// <summary>
    /// Зарегистрировать автомаппер
    /// </summary>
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