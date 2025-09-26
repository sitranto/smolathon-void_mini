namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.Pictures;

/// <summary>
/// Модель файла изображения
/// </summary>
public class PictureFileModel
{
    /// <summary>
    /// Поток изображения
    /// </summary>
    public required Stream FileStream { get; set; }
    
    /// <summary>
    /// Название изображения
    /// </summary>
    public required string FileName { get; set; }
    
    /// <summary>
    /// Mime type изображения
    /// </summary>
    public required string MimeType { get; set; }

}