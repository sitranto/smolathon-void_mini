namespace TrafficProcessingApi.ContentManager.Web.Models;

/// <summary>
/// API-модель текстового контента
/// </summary>
public class TextContentApiModel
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