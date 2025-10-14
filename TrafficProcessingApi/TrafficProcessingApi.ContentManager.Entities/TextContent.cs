namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Сущность текстового элемента
/// </summary>
public class TextContent
{
    /// <summary>
    /// Идентификатор, название элемента веб-страницы, для которого нужно текстовое содержание
    /// </summary>
    public required string Id { get; set; }

    public required string Value { get; set; }
}