using TrafficProcessingApi.ContentManager.Services.Contracts.Models;

namespace TrafficProcessingApi.ContentManager.Services.Contracts;

/// <summary>
/// Сервис для управления проектами
/// </summary>
public interface IProjectService
{
    /// <summary>
    /// Получить проекты
    /// </summary>
    Task<List<ProjectModel>> GetAllProjects(CancellationToken cancellationToken);
    
    /// <summary>
    /// Создать проект
    /// </summary>
    Task CreateProject(ProjectCreateModel createModel, CancellationToken cancellationToken);
    
    /// <summary>
    /// Обновить информацию о проекте
    /// </summary>
    Task UpdateProject(Guid id, ProjectCreateModel updateModel, CancellationToken cancellationToken);
    
    /// <summary>
    /// Удалить проект
    /// </summary>
    Task RemoveProject(Guid id, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить статусы для проектов
    /// </summary>
    Task<List<ProjectStatusModel>> GetProjectStatuses(CancellationToken cancellationToken);
    
    /// <summary>
    /// Создать статус
    /// </summary>
    Task AddProjectStatus(ProjectStatusCreateModel createModel, CancellationToken cancellationToken);
    
    /// <summary>
    /// Обновить статус для проекта
    /// </summary>
    Task UpdateProjectStatus(Guid id, ProjectStatusCreateModel updateModel, CancellationToken cancellationToken);
    
    /// <summary>
    /// Удалить статус для проекта
    /// </summary>
    Task RemoveProjectStatus(Guid id, CancellationToken cancellationToken);
}