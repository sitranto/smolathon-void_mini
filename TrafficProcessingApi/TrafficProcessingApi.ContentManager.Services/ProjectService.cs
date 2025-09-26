using AutoMapper;
using TrafficProcessingApi.Common.Core.Contracts;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;

namespace TrafficProcessingApi.ContentManager.Services;

/// <inheritdoc cref="IProjectService" />
public class ProjectService(
    IProjectReadRepository projectReadRepository,
    IProjectWriteRepository projectWriteRepository,
    IPictureReadRepository pictureReadRepository,
    IProjectStatusReadRepository projectStatusReadRepository,
    IProjectStatusWriteRepository projectStatusWriteRepository,
    IContentManagerUnitOfWork unitOfWork,
    // ReSharper disable once ParameterOnlyUsedForPreconditionCheck.Local
    IIdentityProvider identityProvider,
    IMapper mapper)
    : IProjectService, IContentManagerServicesAnchor
{
    async Task<List<ProjectModel>> IProjectService.GetAllProjects(CancellationToken cancellationToken)
    {
        var projects = await projectReadRepository.GetAllProjects(cancellationToken);
        
        return mapper.Map<List<ProjectModel>>(projects);
    }

    async Task IProjectService.CreateProject(ProjectCreateModel createModel, CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeProjects();
        await GetLinkedEntitiesOrThrow(createModel, cancellationToken);

        var project = mapper.Map<Project>(createModel);
        
        projectWriteRepository.Add(project);

        await unitOfWork.SaveChangesAsync(cancellationToken);
    }


    async Task IProjectService.UpdateProject(ProjectUpdateModel updateModel, CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeProjects();
        
        var project = await GetProjectOrThrow(updateModel.Id, cancellationToken);
        await GetLinkedEntitiesOrThrow(updateModel, cancellationToken);
        
        project.Name = updateModel.Name;
        project.Description = updateModel.Description;
        project.EndDate = updateModel.EndDate;
        project.StartDate = updateModel.StartDate;
        project.Executor = updateModel.Executor;
        project.Progress = updateModel.Progress;
        project.PictureId = updateModel.PictureId;
        project.ProjectStatusId = updateModel.ProjectStatusId;
        
        projectWriteRepository.Update(project);
        
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    async Task IProjectService.RemoveProject(Guid id, CancellationToken cancellationToken)
    {
        var project = await GetProjectOrThrow(id, cancellationToken);
        
        projectWriteRepository.Delete(project);
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    async Task<List<ProjectStatusModel>> IProjectService.GetProjectStatuses(CancellationToken cancellationToken)
    {
        var statuses = await projectStatusReadRepository.GetAll(cancellationToken);
        
        return mapper.Map<List<ProjectStatusModel>>(statuses);
    }

    async Task IProjectService.AddProjectStatus(ProjectStatusCreateModel createModel, CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeProjects();
        
        var status = mapper.Map<ProjectStatus>(createModel);
        
        projectStatusWriteRepository.Add(status);
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    async Task IProjectService.UpdateProjectStatus(ProjectStatusUpdateModel updateModel,
        CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeProjects();
        var status = await GetStatusOrThrow(updateModel.Id, cancellationToken);
        
        status.Name = updateModel.Name;
        
        projectStatusWriteRepository.Update(status);
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }


    async Task IProjectService.RemoveProjectStatus(Guid id, CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeProjects();
        if (await projectReadRepository.AnyWithStatusId(id, cancellationToken))
        {
            throw new ContentManagerInvalidOperationException("Невозможно удалить статус, установленный на каких-то проектах");
        }
        
        var status = await GetStatusOrThrow(id, cancellationToken);
        
        projectStatusWriteRepository.Delete(status);
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    private async Task GetLinkedEntitiesOrThrow(ProjectCreateModel createModel, CancellationToken cancellationToken)
    {
        _ = await pictureReadRepository.GetById(createModel.PictureId, cancellationToken)
            ?? throw new ContentManagerNotFoundException();
        _ = await projectStatusReadRepository.GetById(createModel.ProjectStatusId, cancellationToken)
            ?? throw new ContentManagerNotFoundException();
    }

    private void ThrowIfCannotChangeProjects()
    {
        if (identityProvider.Role != IdentityConstants.EditorRole && identityProvider.Role != IdentityConstants.AdminRole)
        {
            throw new ContentManagerAccessException();
        }
    }

    private async Task<Project> GetProjectOrThrow(Guid id, CancellationToken cancellationToken)
    {
        var project = await projectReadRepository.GetProjectById(id, cancellationToken)
                      ?? throw new ContentManagerNotFoundException();
        return project;
    }

    private async Task<ProjectStatus> GetStatusOrThrow(Guid id, CancellationToken cancellationToken)
    {
        var status = await projectStatusReadRepository.GetById(id, cancellationToken)
                     ?? throw new ContentManagerNotFoundException();
        return status;
    }
}