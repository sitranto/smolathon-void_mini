using TrafficProcessingApi.Analytics.Services.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts.Models;

namespace TrafficProcessingApi.Analytics.Services;

public class TrafficLightService : ITrafficLightService, IAnalyticsServicesAnchor
{
    public Task<TrafficLightModel> GetById(Guid id, CancellationToken cancellationToken)
    {
        throw new NotImplementedException();
    }

    public Task<ICollection<TrafficLightModel>> GetAll(CancellationToken cancellationToken)
    {
        throw new NotImplementedException();
    }

    public Task Create(TrafficLightAddModel addModel, CancellationToken cancellationToken)
    {
        throw new NotImplementedException();
    }

    public Task Update(TrafficLightUpdateModel updateModel, CancellationToken cancellationToken)
    {
        throw new NotImplementedException();
    }
}