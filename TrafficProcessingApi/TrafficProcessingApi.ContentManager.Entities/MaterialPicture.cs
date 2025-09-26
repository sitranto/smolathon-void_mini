using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Связь материал-ресурс
/// </summary>
public class MaterialPicture : EntityBase
{
    /// <summary>
    /// Идентификатор материала
    /// </summary>
    public Guid MaterialId { get; set; }
    
    /// <summary>
    /// Идентификатор изображения
    /// </summary>
    public Guid PictureId { get; set; }
    
    /// <summary>
    /// Навигационное свойство
    /// </summary>
    public required Material Material { get; set; }
    
    /// <summary>
    /// Навигационное свойство
    /// </summary>
    public required Picture Picture { get; set; }
}