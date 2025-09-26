using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

/// <summary>
/// Интерфейс чтения тегов
/// </summary>
public interface ITagReadRepository
{
    /// <summary>
    /// Получить тег по идентификатору
    /// </summary>
    public Task<Tag?> GetById(Guid id, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все теги
    /// </summary>
    public Task<ICollection<Tag>> GetAll(CancellationToken cancellationToken);
}