namespace TrafficProcessingApi.ContentManager.Web.Models;

/// <summary>
/// API-запрос на создание текстового контента сайта
/// </summary>
public class CreateTextContextApiModel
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