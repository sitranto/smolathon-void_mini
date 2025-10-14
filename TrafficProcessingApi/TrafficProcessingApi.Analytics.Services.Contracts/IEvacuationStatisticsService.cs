using TrafficProcessingApi.Analytics.Services.Contracts.Models;

namespace TrafficProcessingApi.Analytics.Services.Contracts;

public interface IEvacuationStatisticsService
{
    public Task<SummaryEvacuationStatisticsModel> GetSummaryEvacuationStatistics(DateOnly from, DateOnly to ,CancellationToken cancellationToken);
    
    public Task<SummaryEvacuationStatisticsAdminModel> GetSummaryEvacuationStatisticsForAdmin(DateOnly from, DateOnly to ,CancellationToken cancellationToken);
}