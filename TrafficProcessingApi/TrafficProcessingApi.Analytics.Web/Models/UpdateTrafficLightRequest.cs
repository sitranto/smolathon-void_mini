using TrafficProcessingApi.Analytics.Services.Contracts.Models;

namespace TrafficProcessingApi.Analytics.Web.Models;

/// <summary>
/// Модель запроса обновления светофора
/// </summary>
public class UpdateTrafficLightRequest
{
    /// <summary>
    /// Адрес установки
    /// </summary>
    public required string Adress { get; set; }

    /// <summary>
    /// Год установки
    /// </summary>
    public int Year { get; set; }

    /// <summary>
    /// Идентификатор статуса светофора
    /// </summary>
    public Guid TrafficLightStatusId { get; set; }

    /// <summary>
    /// Идентификатор типа светофора
    /// </summary>
    public Guid TrafficLightTypeId { get; set; }
}