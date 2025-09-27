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
    public required string Title { get; set; }
    
    /// <summary>
    /// Содержание материала
    /// </summary>
    public required string Content { get; set; }
    
    /// <summary>
    /// Краткое содержание
    /// </summary>
    public required string Preview { get; set; }
    
    /// <summary>
    /// Является ли материал активным
    /// </summary>
    public bool IsActive { get; set; } 
    
    /// <summary>
    /// Идентификатор изображения
    /// </summary>
    public Guid PictureId { get; set; }
    
    /// <summary>
    /// Дата создания
    /// </summary>
    public DateTime CreatedDate { get; set; }
    
    /// <summary>
    /// Идентификатор типа материала
    /// </summary>
    public Guid MaterialTypeId { get; set; }
    
    /// <summary>
    /// Идентификатор тега
    /// </summary>
    public Guid TagId { get; set; }
    
    /// <summary>
    /// Навигационное свойство
    /// </summary>
    public required MaterialType MaterialType { get; set; }
    
    /// <summary>
    /// Навигационное свойство
    /// </summary>
    public required Picture Picture { get; set; }
    
    /// <summary>
    /// Навигационное свойство
    /// </summary>
    public required Tag Tag { get; set; }
}