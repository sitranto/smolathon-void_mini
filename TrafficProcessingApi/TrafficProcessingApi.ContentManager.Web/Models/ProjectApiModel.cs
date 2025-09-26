namespace TrafficProcessingApi.ContentManager.Web.Models;

/// <summary>
/// API-модель проекта
/// </summary>
public class ProjectApiModel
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
    /// Идентификатор картинки
    /// </summary>
    public Guid PictureId { get; set; }

    /// <summary>
    /// Статус проекта
    /// </summary>
    public required ProjectStatusApiModel ProjectStatus { get; set; }
    
}