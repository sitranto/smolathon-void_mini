using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Common.Context;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Entities.Configuration;
using TrafficProcessingApi.ContentManager.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Context;

public class ContentManagerDbContext(DbContextOptions<ContentManagerDbContext> options)
    : DbContextBase<IContentManagerConfiguration>(options),
        IContentManagerReader,
        IContentManagerWriter,
        IContentManagerUnitOfWork
{
    protected override async Task SeedDatabase()
    {
        MaterialType[] materialTypes =
        [
            new() { Name = MaterialTypeConstants.NewsName },
            new() { Name = MaterialTypeConstants.ArticleName }
        ];

        Tag[] tags =
        [
            new() { Name = "Технологии" },
            new() { Name = "Инфраструктура" },
            new() { Name = "Изменения" },
            new() { Name = "Статистика" },
            new() { Name = "Модернизация" },
            new() { Name = "Экология" }
        ];

        ProjectStatus[] projectStatuses =
        [
            new() { Name = "Планирование" },
            new() { Name = "В работе" },
            new() { Name = "Завершён" },
            new() { Name = "Приостановлен" },
        ];

        var values = projectStatuses.Cast<object>().Concat(tags).Concat(materialTypes);
        AddRange(values);
        await SaveChangesAsync();
    }
}