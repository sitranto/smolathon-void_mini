using TrafficProcessingApi.Analytics.Entities;

namespace TrafficProcessingApi.Analytics.Repositories.Contracts;

public interface ITrafficLightReadRepository
{
    public Task<TrafficLight?> GetById(Guid id, CancellationToken cancellationToken);
    
    public Task<ICollection<TrafficLight>> GetAll(CancellationToken cancellationToken);
}