using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

public interface IEducationReadRepository
{
    public Task<Education?> GetById(Guid id, CancellationToken cancellationToken);
    
    public Task<ICollection<Education>> GetAll(CancellationToken cancellationToken);
}