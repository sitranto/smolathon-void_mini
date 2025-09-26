using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

/// <summary>
/// Репозиторий на чтение ресурсов
/// </summary>
public interface IResourceReadRepository
{
    /// <summary>
    /// Найти ресурс по названию
    /// </summary>
    Task<Resource?> GetResourceByFileName(string name, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все ресурсы
    /// </summary>
    Task<List<Resource>> GetAllResources(ResourceFilter filter ,CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить ресурс по идентификатору
    /// </summary>
    Task<Resource?> GetResourceById(Guid id, CancellationToken cancellationToken);
}