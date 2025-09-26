using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Models;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;

namespace TrafficProcessingApi.ContentManager.Repositories.Projects;

/// <inheritdoc cref="IProjectReadRepository" />
public class ProjectReadRepository(IContentManagerReader reader) : IProjectReadRepository, IContentManagerRepositoriesAnchor
{
    public Task<List<ProjectDbModel>> GetAllProjects(CancellationToken cancellationToken)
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
                StartDate = x.StartDate
            }).ToListAsync(cancellationToken);

    public Task<Project?> GetProjectById(Guid id, CancellationToken cancellationToken) 
        => reader.Read<Project>().SingleOrDefaultAsync(x => x.Id == id, cancellationToken);
}