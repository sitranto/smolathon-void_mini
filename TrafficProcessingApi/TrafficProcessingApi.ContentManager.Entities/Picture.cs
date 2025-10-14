using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Сущность изображения 
/// </summary>
public class Picture : EntityBase
{
    /// <summary>
    /// Название изображения
    /// </summary>
    public required string Name { get; set; }
    
    /// <summary>
    /// Mime type изображения
    /// </summary>
    public required string MimeType { get; set; }
}