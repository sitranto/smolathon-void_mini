using Microsoft.EntityFrameworkCore;

namespace TrafficProcessingApi.Common.Context.Extensions;

/// <summary>
/// Методы расширения для <see cref="ModelBuilder"/>
/// </summary>
public static class ModelBuilderExtension
{
    /// <summary>
    /// Сканирует сборку и применяет все найденные <see cref="IEntityTypeConfiguration{TEntity}" /> с маркерным интерфейсом
    /// </summary>
    public static void ApplyAllConfigurations(this ModelBuilder modelBuilder, Type type)
    {
        var assembly = type.Assembly;
        var typesToRegister = assembly
            .GetTypes()
            .Where(t =>
            {
                var interfaces = t.GetInterfaces();
                var isConfiguration = interfaces
                    .Any(gi => gi.IsGenericType &&
                               gi.GetGenericTypeDefinition() == typeof(IEntityTypeConfiguration<>));
                var isMarked = interfaces.Any(i => i == type);
                return isConfiguration && isMarked;
            })
            .ToList();

        foreach (var typeToRegister in typesToRegister)
        {
            dynamic configurationInstance = Activator.CreateInstance(typeToRegister)!;
            if (configurationInstance != null)
            {
                modelBuilder.ApplyConfiguration(configurationInstance);
            }
        }
    }
}
