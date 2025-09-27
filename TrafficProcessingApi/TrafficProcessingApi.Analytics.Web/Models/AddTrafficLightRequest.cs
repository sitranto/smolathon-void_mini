namespace TrafficProcessingApi.Analytics.Web.Models;

/// <summary>
/// Модель запроса для добавления светофора
/// </summary>
public class AddTrafficLightRequest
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