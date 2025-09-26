namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;

/// <summary>
/// Модель обновления проекта
/// </summary>
public class ProjectUpdateModel : ProjectCreateModel
{
    public Guid Id { get; set; }   
}