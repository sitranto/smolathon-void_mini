using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Сущность проекта
/// </summary>
public class Project : EntityBase
{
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
    /// Идентификатор статуса проекта
    /// </summary>
    public Guid ProjectStatusId { get; set; }

    /// <summary>
    /// Навигационное свойство статуса проекта
    /// </summary>
    public required ProjectStatus ProjectStatus { get; set; }

    /// <summary>
    /// Идентификатор картинки
    /// </summary>
    public Guid PictureId { get; set; }
}