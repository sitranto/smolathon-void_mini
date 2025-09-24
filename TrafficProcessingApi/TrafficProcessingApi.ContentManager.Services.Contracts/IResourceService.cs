using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Services.Contracts;

/// <summary>
/// Интерфейс сервиса ресурсов
/// </summary>
public interface IResourceService
{
    /// <summary>
    /// Получить данные ресурса по идентификатору
    /// </summary>
    public Task<Resource?> GetById(Guid id, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить данные ресурса по имени
    /// </summary>
    public Task<Resource?> GetByName(string name, CancellationToken cancellationToken);
    
}