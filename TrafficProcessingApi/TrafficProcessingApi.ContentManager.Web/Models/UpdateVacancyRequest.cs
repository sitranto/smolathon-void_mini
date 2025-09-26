namespace TrafficProcessingApi.ContentManager.Web.Models;

/// <summary>
/// Модель запроса обновления вакансии
/// </summary>
public class UpdateVacancyRequest : AddVacancyRequest
{
    /// <summary>
    /// Идентификатор вакансии
    /// </summary>
    public required Guid Id { get; set; }
}