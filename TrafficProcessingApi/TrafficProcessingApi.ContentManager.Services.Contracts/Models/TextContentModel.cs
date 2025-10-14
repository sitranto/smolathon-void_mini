namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models;

/// <summary>
/// DTO текстового контента веб-сайта для сервисов
/// </summary>
public class TextContentModel
{
    /// <summary>
    /// Название
    /// </summary>
    public required string Name { get; set; }
    
    /// <summary>
    /// Текстовое значение
    /// </summary>
    public required string Value { get; set; }
}