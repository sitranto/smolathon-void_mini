using TrafficProcessingApi.Analytics.Entities;

namespace TrafficProcessingApi.Analytics.Repositories.Contracts;

public interface ITrafficLightStatusReadRepository
{
    public Task<ICollection<TrafficLightStatus>> GetAll(CancellationToken cancellationToken);
    
    public Task<TrafficLightStatus?> GetById(Guid id, CancellationToken cancellationToken);
}