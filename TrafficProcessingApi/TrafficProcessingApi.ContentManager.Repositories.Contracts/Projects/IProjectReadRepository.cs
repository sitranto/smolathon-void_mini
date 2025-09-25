using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Models;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;

/// <summary>
/// Репозиторий на чтение проектов
/// </summary>
public interface IProjectReadRepository
{
    Task<List<ProjectDbModel>> GetAllProjects(CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить проект по айди
    /// </summary>
    /// <remarks>
    /// Модель не заполнена связанными сущностями
    /// </remarks>
    Task<Project?> GetProjectById(Guid id, CancellationToken cancellationToken);
}