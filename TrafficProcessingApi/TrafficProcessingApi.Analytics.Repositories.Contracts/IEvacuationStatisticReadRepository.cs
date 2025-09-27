using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts.Models;

namespace TrafficProcessingApi.Analytics.Repositories.Contracts;

public interface IEvacuationStatisticReadRepository
{
    public Task<SummaryEvacuationStatistics>  GetSummaryEvacuationStatistics(DateOnly from, DateOnly to, CancellationToken cancellationToken);
    
    public Task<SummaryEvacuationStatisticsAdmin>  GetSummaryEvacuationStatisticsForAdmin(DateOnly from, DateOnly to, CancellationToken cancellationToken);
}