namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;

/// <summary>
/// DTO-модель статуса проекта для сервисов
/// </summary>
public class ProjectStatusModel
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