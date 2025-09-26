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
    
    /// <summary>
    /// Есть ли в БД проект с определенным статусом по айди статуса
    /// </summary>
    Task<bool> AnyWithStatusId(Guid id, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить неполную модель проекта по имени
    /// </summary>
    Task<Project?> GetProjectByName(string name, CancellationToken cancellationToken);
}