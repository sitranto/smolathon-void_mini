using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;

public interface IProjectStatusReadRepository
{
    /// <summary>
    /// Получить все статусы для проектов
    /// </summary>
    Task<List<ProjectStatus>> GetAll(CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить картинку по идентификатору
    /// </summary>
    Task<ProjectStatus?> GetById(Guid id, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить статус по названию
    /// </summary>
    Task<ProjectStatus?> GetByName(string name, CancellationToken cancellationToken);
}