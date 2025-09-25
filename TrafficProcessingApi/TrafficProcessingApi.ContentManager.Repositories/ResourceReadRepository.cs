using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

public class ResourceReadRepository(IContentManagerReader reader) : IResourceReadRepository
{
    Task<Resource?> IResourceReadRepository.GetResourceByFileName(string name, CancellationToken cancellationToken) 
        => reader.Read<Resource>().SingleOrDefaultAsync(r => r.Name == name, cancellationToken);

    Task<List<Resource>> IResourceReadRepository.GetAllResources(CancellationToken cancellationToken) 
        => reader.Read<Resource>().ToListAsync(cancellationToken);
}