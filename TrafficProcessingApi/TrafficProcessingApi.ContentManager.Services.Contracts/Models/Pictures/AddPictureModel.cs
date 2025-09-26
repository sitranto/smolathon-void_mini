namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.Pictures;

/// <summary>
/// Модель на добавление изображения
/// </summary>
public class AddPictureModel
{
    /// <summary>
    /// Название
    /// </summary>
    public required string Name { get; set; }
    
    /// <summary>
    /// Поток изображения
    /// </summary>
    public required Stream FileStream { get; set; }
    
    /// <summary>
    /// Mime Type изображения
    /// </summary>
    public required string MimeType { get; set; }
}