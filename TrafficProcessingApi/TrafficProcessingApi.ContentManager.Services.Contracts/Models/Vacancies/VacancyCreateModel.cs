namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.Vacancies;

/// <summary>
/// Модель создания вакансии
/// </summary>
public class VacancyCreateModel
{
    /// <summary>
    /// Имя
    /// </summary>
    public required string Name { get; set; }
    
    /// <summary>
    /// Описание
    /// </summary>
    public required string Description { get; set; }
    
    /// <summary>
    /// Заплата
    /// </summary>
    public int Salary { get; set; }
    
    /// <summary>
    /// Требования
    /// </summary>
    public required string Requirements { get; set; }
    
    /// <summary>
    /// Обязанности
    /// </summary>
    public required string Responsibilities { get; set; }
    
    /// <summary>
    /// Идентификатор типа занятости
    /// </summary>
    public Guid EmploymentTypeId { get; set; }
    
    /// <summary>
    /// Опыт работы
    /// </summary>
    public int Experience  { get; set; }
    
    /// <summary>
    /// Идентификатор образования
    /// </summary>
    public Guid EducationId { get; set; }
    
    /// <summary>
    /// Место работы
    /// </summary>
    public required string PlaceWork { get; set; }
}