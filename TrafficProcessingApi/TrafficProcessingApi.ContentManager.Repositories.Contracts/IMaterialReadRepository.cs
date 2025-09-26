using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

/// <summary>
/// Интерфейс репозитория для чтения материалов
/// </summary>
public interface IMaterialReadRepository
{
    
    /// <summary>
    /// Получить материал по идентификатору
    /// </summary>
    public Task<Material? > GetMaterialById(Guid id, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все материалы 
    /// </summary>
    public Task<ICollection<Material>> GetAllMaterials(CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все теги
    /// </summary>
    public Task<ICollection<Tag>> GetTags(CancellationToken cancellationToken);
    
}