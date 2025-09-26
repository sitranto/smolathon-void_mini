using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.Materials;

/// <summary>
/// Модель материала
/// </summary>
public class MaterialModel
{
    /// <summary>
    /// Идентификатор
    /// </summary>
    public Guid Id { get; set; }
    
    /// <summary>
    /// Заголовок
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
    /// Тип материала
    /// </summary>
    public required MaterialType MaterialType { get; set; }
    
    /// <summary>
    /// Тег материала
    /// </summary>
    public required Tag Tag { get; set; }
}