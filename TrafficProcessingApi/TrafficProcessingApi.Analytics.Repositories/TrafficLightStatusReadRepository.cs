using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Analytics.Context.Contracts;
using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts;

namespace TrafficProcessingApi.Analytics.Repositories;

public class TrafficLightStatusReadRepository(IAnalyticsReader reader) : ITrafficLightStatusReadRepository, IAnalyticsRepositoriesAnchor
{
    public async Task<ICollection<TrafficLightStatus>> GetAll(CancellationToken cancellationToken)
    {
        return await reader.Read<TrafficLightStatus>().ToListAsync(cancellationToken);
    }

    public async Task<TrafficLightStatus?> GetById(Guid id, CancellationToken cancellationToken)
    {
        return await reader.Read<TrafficLightStatus>().SingleOrDefaultAsync(x => x.Id == id, cancellationToken);
    }
}