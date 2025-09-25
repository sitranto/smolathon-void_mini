using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Связь материал-ресурс
/// </summary>
public class MaterialResource : EntityBase
{
    /// <summary>
    /// Идентификатор материала
    /// </summary>
    public Guid MaterialId { get; set; }
    
    /// <summary>
    /// Идентификатор ресурса
    /// </summary>
    public Guid ResourceId { get; set; }
    
    /// <summary>
    /// Навигационное свойство
    /// </summary>
    public required Material Material { get; set; }
    
    /// <summary>
    /// Навигационное свойство
    /// </summary>
    public required Resource Resource { get; set; }
}