using TrafficProcessingApi.Common.Contracts;

namespace TrafficProcessingApi.Analytics.Services.Contracts.Exceptions;

public class AnalyticsValidationException(IEnumerable<InvalidateItemModel> errors) : AnalitycsException
{
    /// <summary>
    /// Ошибки
    /// </summary>
    public IEnumerable<InvalidateItemModel> Errors { get; } = errors;
}