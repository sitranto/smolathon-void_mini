using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

public interface IResourceReadRepository
{
    /// <summary>
    /// Найти ресурс по названию
    /// </summary>
    Task<Resource?> GetResourceByFileName(string name, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все ресурсы
    /// </summary>
    Task<List<Resource>> GetAllResources(CancellationToken cancellationToken);
}