using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;

namespace TrafficProcessingApi.ContentManager.Repositories.Projects;

/// <inheritdoc cref="ProjectStatusReadRepository" />
public class ProjectStatusReadRepository(IContentManagerReader reader) : IProjectStatusReadRepository, IContentManagerRepositoriesAnchor
{
    public Task<List<ProjectStatus>> GetAll(CancellationToken cancellationToken)
        => reader.Read<ProjectStatus>().ToListAsync(cancellationToken);

    Task<ProjectStatus?> IProjectStatusReadRepository.GetById(Guid id, CancellationToken cancellationToken)
        => reader.Read<ProjectStatus>().SingleOrDefaultAsync(x => x.Id == id, cancellationToken);
}