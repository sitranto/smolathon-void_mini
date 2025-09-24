using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

public interface IResourceReadRepository
{
    Task<Resource?> GetResourceByFileName(string name, CancellationToken cancellationToken);
    Task<Resource?> GetResourceById(Guid id, CancellationToken cancellationToken);
}