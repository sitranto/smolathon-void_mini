using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Связь материал-тег
/// </summary>
public class MaterialTag : EntityBase
{
    /// <summary>
    /// Идентификатор материала
    /// </summary>
    public Guid MaterialId { get; set; }
    
    /// <summary>
    /// Идентификатор тега
    /// </summary>
    public Guid TagId { get; set; }
    
    /// <summary>
    /// Навигационное свойство
    /// </summary>
    public required Material Material{ get; set; }
    
    /// <summary>
    /// Навигационное свойство
    /// </summary>
    public required Tag Tag{ get; set; }
}