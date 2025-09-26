using System.Xml;
using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.Vacancies;

/// <summary>
/// Модель вакансии
/// </summary>
public class VacancyModel
{
    /// <summary>
    /// Идентификатор
    /// </summary>
    public Guid Id { get; set; }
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
    /// Тип занятости
    /// </summary>
    public required EmploymentType EmploymentType { get; set; }
    
    /// <summary>
    /// Опыт работы
    /// </summary>
    public int Experience { get; set; }
    
    /// <summary>
    ///  Образование
    /// </summary>
    public required Education Education { get; set; }
    
    /// <summary>
    /// Место работы
    /// </summary>
    public required string PlaceWork { get; set; }
}