using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

public interface IEducationReadRepository
{
    public Task<Education?> GetById(Guid vacancyId, CancellationToken cancellationToken);
}