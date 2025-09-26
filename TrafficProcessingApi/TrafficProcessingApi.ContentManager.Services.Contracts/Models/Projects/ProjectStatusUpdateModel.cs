namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;

/// <summary>
/// Модель обновления статуса проекта
/// </summary>
public class ProjectStatusUpdateModel : ProjectStatusCreateModel
{
    public Guid Id { get; set; }
}