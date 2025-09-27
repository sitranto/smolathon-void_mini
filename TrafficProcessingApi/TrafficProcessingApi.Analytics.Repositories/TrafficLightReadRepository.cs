using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Analytics.Context.Contracts;
using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts;

namespace TrafficProcessingApi.Analytics.Repositories;

public class TrafficLightReadRepository(IAnalyticsReader reader) : ITrafficLightReadRepository, IAnalyticsRepositoriesAnchor
{
    public async Task<TrafficLight?> GetById(Guid id, CancellationToken cancellationToken)
    {
        return await reader.Read<TrafficLight>()
            .Include(x => x.TrafficLightStatus)
            .Include(x => x.TrafficLightType)
            .SingleOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<ICollection<TrafficLight>> GetAll(CancellationToken cancellationToken)
    {
        return await reader.Read<TrafficLight>()
            .Include(x => x.TrafficLightStatus)
            .Include(x => x.TrafficLightType)
            .ToListAsync(cancellationToken);
    }
}