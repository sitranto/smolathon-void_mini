using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Models;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;

namespace TrafficProcessingApi.ContentManager.Repositories.Projects;

/// <inheritdoc cref="IProjectReadRepository" />
public class ProjectReadRepository(IContentManagerReader reader) : IProjectReadRepository, IContentManagerRepositoriesAnchor
{
    Task<List<ProjectDbModel>> IProjectReadRepository.GetAllProjects(CancellationToken cancellationToken)
        => reader.Read<Project>()
            .Select(x => new ProjectDbModel
            {
                Name = x.Name,
                ProjectStatus = x.ProjectStatus,
                Description = x.Description,
                Executor = x.Executor,
                EndDate = x.EndDate,
                Id = x.Id,
                Progress = x.Progress,
                StartDate = x.StartDate,
                PictureId = x.PictureId
            }).ToListAsync(cancellationToken);

    Task<Project?> IProjectReadRepository.GetProjectById(Guid id, CancellationToken cancellationToken) 
        => reader.Read<Project>().SingleOrDefaultAsync(x => x.Id == id, cancellationToken);

    Task<bool> IProjectReadRepository.AnyWithStatusId(Guid id, CancellationToken cancellationToken) 
        => reader.Read<Project>().AnyAsync(x => x.ProjectStatusId == id, cancellationToken);

    Task<Project?> IProjectReadRepository.GetProjectByName(string name, CancellationToken cancellationToken)
        => reader.Read<Project>().SingleOrDefaultAsync(x => x.Name == name, cancellationToken);
}