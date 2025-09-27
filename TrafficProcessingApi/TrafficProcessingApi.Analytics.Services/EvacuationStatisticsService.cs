using AutoMapper;
using TrafficProcessingApi.Analytics.Repositories.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts.Models;

namespace TrafficProcessingApi.Analytics.Services;

public class EvacuationStatisticsService(IEvacuationStatisticReadRepository readRepository, IMapper mapper) :  IEvacuationStatisticsService, IAnalyticsServicesAnchor
{
    public async Task<SummaryEvacuationStatisticsModel> GetSummaryEvacuationStatistics(DateOnly from, DateOnly to, CancellationToken cancellationToken)
    {
        var summaryEvacuationStatisticsModel = await readRepository.GetSummaryEvacuationStatistics(from, to, cancellationToken);
        return mapper.Map<SummaryEvacuationStatisticsModel>(summaryEvacuationStatisticsModel);
    }

    public async Task<SummaryEvacuationStatisticsAdminModel> GetSummaryEvacuationStatisticsForAdmin(DateOnly from, DateOnly to, CancellationToken cancellationToken)
    {
        var summaryEvacuationStatisticsAdminModel = await readRepository.GetSummaryEvacuationStatisticsForAdmin(from, to, cancellationToken);
        return mapper.Map<SummaryEvacuationStatisticsAdminModel>(summaryEvacuationStatisticsAdminModel);
    }
}