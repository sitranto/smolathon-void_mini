using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Analytics.Context.Contracts;
using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts;

namespace TrafficProcessingApi.Analytics.Repositories;

public class TrafficLightTypeReadRepository(IAnalyticsReader reader) : ITrafficLightTypeReadRepository, IAnalyticsRepositoriesAnchor
{
    public async Task<TrafficLightType?> GetById(Guid id, CancellationToken cancellationToken)
    {
        return await reader.Read<TrafficLightType>().SingleOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<ICollection<TrafficLightType>> GetAll(CancellationToken cancellationToken)
    {
        return await reader.Read<TrafficLightType>().ToListAsync(cancellationToken);
    }
}