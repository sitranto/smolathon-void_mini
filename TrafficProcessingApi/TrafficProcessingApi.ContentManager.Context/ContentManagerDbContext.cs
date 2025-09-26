using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Common.Context;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Entities.Configuration;
using TrafficProcessingApi.ContentManager.Entities.Contracts;
using EmploymentType = TrafficProcessingApi.ContentManager.Entities.EmploymentType;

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

        Education[] educations = 
        [
            new() { Name = "Высшее"},
            new() { Name = "Среднее общее"},
            new() { Name = "Среднее специальное"},
            new() { Name = "Нет"}
        ];

        EmploymentType[] employmentTypes =
        [
            new() { Name = "Полная занятость"},
            new() { Name = "Частичная занятость"},
            new() { Name = "Контракт"}
        ];

        var values = projectStatuses.Cast<object>().Concat(tags).Concat(materialTypes).Concat(educations).Concat(employmentTypes);
        AddRange(values);
        await SaveChangesAsync();
    }
}