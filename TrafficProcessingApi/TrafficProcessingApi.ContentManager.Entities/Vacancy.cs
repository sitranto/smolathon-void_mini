using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Сущность вакансии
/// </summary>
public class Vacancy : EntityBase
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
    
    /// <summary>
    /// Навигационное свойство
    /// </summary>
    public required EmploymentType EmploymentType { get; set; }
    
    /// <summary>
    /// Навигационное свойство
    /// </summary>
    public required Education Education { get; set; }
}