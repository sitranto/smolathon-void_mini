namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models;

/// <summary>
/// Модель создания статуса для проекта
/// </summary>
public class ProjectStatusCreateModel
{
    /// <summary>
    /// Название статуса
    /// </summary>
    public required string Name { get; set; }
}