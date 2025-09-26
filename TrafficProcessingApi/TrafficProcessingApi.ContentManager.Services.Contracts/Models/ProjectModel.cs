namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models;

public class ProjectModel
{
    /// <summary>
    /// Идентификатор
    /// </summary>
    public Guid Id { get; set; }
    
    /// <summary>
    /// Название
    /// </summary>
    public required string Name { get; set; }

    /// <summary>
    /// Описание
    /// </summary>
    public required string Description { get; set; }

    /// <summary>
    /// Исполнитель
    /// </summary>
    public required string Executor { get; set; }

    /// <summary>
    /// Дата начала
    /// </summary>
    public DateOnly StartDate { get; set; }

    /// <summary>
    /// Дата окончания
    /// </summary>
    public DateOnly EndDate { get; set; }

    /// <summary>
    /// Процент прогресса
    /// </summary>
    public int Progress { get; set; }

    /// <summary>
    /// Навигационное свойство статуса проекта
    /// </summary>
    public required ProjectStatusModel ProjectStatus { get; set; }
}