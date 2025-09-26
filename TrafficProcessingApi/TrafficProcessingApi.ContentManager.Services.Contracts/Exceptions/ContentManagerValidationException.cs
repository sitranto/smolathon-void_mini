using TrafficProcessingApi.Common.Contracts;

namespace TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;

/// <summary>
/// Ошибка валидации CMS
/// </summary>
public class ContentManagerValidationException(IEnumerable<InvalidateItemModel> errors) : ContentManagerException
{
    /// <summary>
    /// Ошибки
    /// </summary>
    public IEnumerable<InvalidateItemModel> Errors { get; } = errors;
}