namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.ResourceModels;

/// <summary>
/// Модель файла ресурса
/// </summary>
public class ResourceFileModel
{
    /// <summary>
    /// Поток файла
    /// </summary>
    public required Stream FileStream { get; set; }
    
    /// <summary>
    /// Название файла
    /// </summary>
    public required string FileName { get; set; }
    
    /// <summary>
    /// Mime type ресурса
    /// </summary>
    public required string MimeType { get; set; }
    
}