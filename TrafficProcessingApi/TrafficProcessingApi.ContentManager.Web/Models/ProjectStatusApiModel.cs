namespace TrafficProcessingApi.ContentManager.Web.Models;

/// <summary>
/// API-модель статуса проекта
/// </summary>
public class ProjectStatusApiModel
{
    /// <summary>
    /// Идентификатор
    /// </summary>
    public Guid Id { get; set; }
    
    /// <summary>
    /// Название
    /// </summary>
    public required string Name { get; set; }
}