using TrafficProcessingApi.ContentManager.Services.Contracts.Models;

namespace TrafficProcessingApi.ContentManager.Services.Contracts;

/// <summary>
/// Сервис для работы с текстовым контентом сайта
/// </summary>
public interface ITextContentService
{
    /// <summary>
    /// Получить текстовое значение по названию
    /// </summary>
    Task<TextContentModel> GetTextContentByName(string name, CancellationToken cancellationToken);
    
    /// <summary>
    /// Обновить текст по названию элемента страницы или создать, если его не существует
    /// </summary>
    Task CreateOrUpdateTextContent(string name, string newVal, CancellationToken cancellationToken);
    
}