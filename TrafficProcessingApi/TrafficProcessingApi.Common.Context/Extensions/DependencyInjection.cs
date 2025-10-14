using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace TrafficProcessingApi.Common.Context.Extensions;

/// <summary>
/// Методы расширения для регистрации зависимостей
/// </summary>
public static class DependencyInjection
{
    /// <summary>
    /// Добавить контекст БД авторизации
    /// </summary>
    /// <remarks>
    /// Работает по соглашению - контекст должен начинаться с префикса и заканчиваться "DbContext".
    /// Интерфейсы сервисов, которые реализует контекст, должны начинаться с того же префикса 
    /// </remarks>
    public static IServiceCollection AddContext<TContext>(this IServiceCollection services, string connectionString) 
        where TContext : DbContext
    {
        services.AddSingleton<DbContextOptions<TContext>>(provider => new DbContextOptionsBuilder<TContext>()
            .UseApplicationServiceProvider(provider)
            .UseNpgsql(connectionString)
            .Options);
        services.AddScoped<TContext>();
        
        var contextType = typeof(TContext);
        
        var prefix = contextType.Name.Replace("DbContext", string.Empty);

        var interfaces = contextType.GetInterfaces().Where(x => x.Name.Contains(prefix));

        foreach (var interfaceToRegister in interfaces)
        {
            services.TryAdd(new ServiceDescriptor(interfaceToRegister,
                provider => provider.GetRequiredService<TContext>(),
                ServiceLifetime.Scoped));
        }
        
        return services;
    }
}