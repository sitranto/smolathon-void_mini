using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts.Models;

namespace TrafficProcessingApi.Analytics.Repositories.Contracts;

public interface IFineStatisticReadRepository
{
    Task<FineStatisticSummary> GetForDateRange(DateOnly from, DateOnly to, CancellationToken cancellationToken);
    
    Task<FineStatistic?> GetById(Guid id, CancellationToken cancellationToken);

    Task<FineStatistic?> GetByDate(DateOnly date, CancellationToken cancellationToken);
}