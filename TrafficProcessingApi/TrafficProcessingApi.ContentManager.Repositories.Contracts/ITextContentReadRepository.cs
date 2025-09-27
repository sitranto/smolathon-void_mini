using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

/// <summary>
/// Репозиторий на чтение текстового контента веб-сайта
/// </summary>
public interface ITextContentReadRepository
{
    /// <summary>
    /// Найти текстовое содержание по названию элемента страницы
    /// </summary>
    Task<TextContent?> GetTextContentByName(string name, CancellationToken cancellationToken);
}