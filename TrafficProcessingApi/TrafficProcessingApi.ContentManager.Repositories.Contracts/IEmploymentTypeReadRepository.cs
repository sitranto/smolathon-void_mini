using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

public interface IEmploymentTypeReadRepository
{
    public Task<EmploymentType?> GetById(Guid id, CancellationToken cancellationToken);
    
    public Task<ICollection<EmploymentType>> GetAll(CancellationToken cancellationToken);
}