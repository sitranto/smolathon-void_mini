namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.ResourceModels;

/// <summary>
/// Модель на добавление ресурса
/// </summary>
public class AddResourceModel
{
    /// <summary>
    /// Имя ресурса
    /// </summary>
    public required string FileName { get; set; } 
    
    /// <summary>
    /// Описание ресурса
    /// </summary>
    public required string Description { get; set; }
    
    /// <summary>
    /// Mime type ресурса
    /// </summary>
    public required string MimeType { get; set; }
    
    /// <summary>
    /// Поток ресурса
    /// </summary>
    public required Stream FileStream { get; set; }
}