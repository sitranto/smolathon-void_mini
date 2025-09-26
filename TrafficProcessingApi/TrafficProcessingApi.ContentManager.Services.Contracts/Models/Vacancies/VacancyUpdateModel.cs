namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.Vacancies;

/// <summary>
/// Модель обновления вакансии
/// </summary>
public class VacancyUpdateModel : VacancyCreateModel
{
    public Guid Id { get; set; }
}