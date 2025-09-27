using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

/// <summary>
/// Интерфейс для чтения типов материала
/// </summary>
public interface IMaterialTypeReadRepository 
{
    /// <summary>
    /// Получить тип материала по идентификатору
    /// </summary>
    public Task<MaterialType?> GetById(Guid id, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все типы материалов
    /// </summary>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    public Task<ICollection<MaterialType>> GetAll(CancellationToken cancellationToken);
}