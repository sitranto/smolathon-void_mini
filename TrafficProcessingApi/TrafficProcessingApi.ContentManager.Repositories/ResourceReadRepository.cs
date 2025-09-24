using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

public class ResourceReadRepository(IContentManagerReader reader) : IResourceReadRepository
{
    public async Task<Resource?> GetResourceByFileName(string name, CancellationToken cancellationToken)
    {
        return await reader.Read<Resource>().SingleOrDefaultAsync(r => r.Name == name, cancellationToken);
    }

    public async Task<Resource?> GetResourceById(Guid id, CancellationToken cancellationToken)
    {
        return await reader.Read<Resource>().SingleOrDefaultAsync(r => r.Id == id, cancellationToken);
    }
}