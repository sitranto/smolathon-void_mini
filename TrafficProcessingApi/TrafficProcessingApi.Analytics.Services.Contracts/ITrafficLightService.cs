using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Services.Contracts.Models;

namespace TrafficProcessingApi.Analytics.Services.Contracts;

public interface ITrafficLightService
{
    public Task<TrafficLightModel> GetById(Guid id, CancellationToken cancellationToken);
    
    public Task<ICollection<TrafficLightModel>> GetAll(CancellationToken cancellationToken);
    
    public Task Create(TrafficLightAddModel addModel, CancellationToken cancellationToken);
    
    public Task Update(TrafficLightUpdateModel updateModel, CancellationToken cancellationToken);
    
    public Task<ICollection<TrafficLightStatus>>  GetStatusAll(CancellationToken cancellationToken);
    
    public Task<ICollection<TrafficLightType>>  GetTypeAll(CancellationToken cancellationToken);
}