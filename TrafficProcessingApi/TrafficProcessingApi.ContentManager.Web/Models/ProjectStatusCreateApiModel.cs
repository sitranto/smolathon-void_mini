namespace TrafficProcessingApi.ContentManager.Web.Models;

/// <summary>
/// API-модель создания статуса проектов
/// </summary>
public class ProjectStatusCreateApiModel
{
    /// <summary>
    /// Название статуса
    /// </summary>
    public required string Name { get; set; }
    
}