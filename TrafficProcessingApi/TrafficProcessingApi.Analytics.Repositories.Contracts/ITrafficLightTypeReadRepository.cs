using TrafficProcessingApi.Analytics.Entities;

namespace TrafficProcessingApi.Analytics.Repositories.Contracts;

public interface ITrafficLightTypeReadRepository
{
    public Task<TrafficLightType?> GetById(Guid id, CancellationToken cancellationToken);
    
    public Task<ICollection<TrafficLightType>> GetAll(CancellationToken cancellationToken);
}