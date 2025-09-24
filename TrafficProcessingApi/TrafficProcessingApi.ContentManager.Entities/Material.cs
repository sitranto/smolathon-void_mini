using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Сущность материала
/// </summary>
public class Material : EntityBase
{
    /// <summary>
    /// Название
    /// </summary>
    public string Name { get; set; } = string.Empty;
    
    /// <summary>
    /// Содержание материала
    /// </summary>
    public string Content { get; set; } = string.Empty;
    
    /// <summary>
    /// Является ли материал активным
    /// </summary>
    public bool IsActive { get; set; } 
    
    /// <summary>
    /// Идентификатор типа материала
    /// </summary>
    public Guid MaterialTypeId { get; set; }
    
    /// <summary>
    /// Навигационное свойство
    /// </summary>
    public required MaterialType MaterialType { get; set; }
}