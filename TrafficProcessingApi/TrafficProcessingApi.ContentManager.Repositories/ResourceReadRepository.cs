using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

/// <inheritdoc cref="IResourceReadRepository" />
public class ResourceReadRepository(IContentManagerReader reader) : IResourceReadRepository, IContentManagerRepositoriesAnchor
{
    Task<Resource?> IResourceReadRepository.GetResourceByFileName(string name, CancellationToken cancellationToken) 
        => reader.Read<Resource>().SingleOrDefaultAsync(r => r.Name == name, cancellationToken);

    Task<List<Resource>> IResourceReadRepository.GetAllResources(ResourceFilter filter, CancellationToken cancellationToken) 
        => reader.Read<Resource>().Filter(filter).ToListAsync(cancellationToken);

    Task<Resource?> IResourceReadRepository.GetResourceById(Guid id, CancellationToken cancellationToken)
        => reader.Read<Resource>().SingleOrDefaultAsync(r => r.Id == id, cancellationToken);
}