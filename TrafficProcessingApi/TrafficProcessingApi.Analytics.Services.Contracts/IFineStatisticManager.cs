using TrafficProcessingApi.Analytics.Services.Contracts.Models.FineStatistic;

namespace TrafficProcessingApi.Analytics.Services.Contracts;

public interface IFineStatisticManager
{
    Task<FineStatisticSummaryModel> GetFineStatisticsInRange(DateOnly from, DateOnly to,
        CancellationToken cancellationToken);
    
    Task AddFineStatistic(FineStatisticCreateModel createModel, CancellationToken cancellationToken);
    
    Task UpdateFineStatistic(FineStatisticUpdateModel updateModel, CancellationToken cancellationToken);
    
    Task RemoveFineStatistic(Guid id, CancellationToken cancellationToken);
}