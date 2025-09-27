using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Analytics.Context.Contracts;
using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts;
using TrafficProcessingApi.Analytics.Repositories.Contracts.Models;

namespace TrafficProcessingApi.Analytics.Repositories;

public class EvacuationStatisticReadRepository(IAnalyticsReader reader) : IEvacuationStatisticReadRepository, IAnalyticsRepositoriesAnchor
{

    public async Task<SummaryEvacuationStatistics> GetSummaryEvacuationStatistics(DateOnly from, DateOnly to, CancellationToken cancellationToken)
    {
         var avgTowCount = await reader.Read<EvacuationStatistic>()
             .Where(x => x.Date >= from && x.Date <= to)
             .AverageAsync(x => x.TowTruckCount, cancellationToken);
         
         var totalTripsCount = await reader.Read<EvacuationStatistic>()
             .Where(x => x.Date >= from && x.Date <= to)
             .SumAsync(x => x.TripsCount, cancellationToken);
         
         var totalEvacuationsCount = await reader.Read<EvacuationStatistic>()
             .Where(x => x.Date >= from && x.Date <= to)
             .SumAsync(x => x.EvacuationsCount, cancellationToken);

         var summaryEvacuationStatistics = new SummaryEvacuationStatistics
         {
             StartDate = from,
             EndDate = to,
             AvgTowCount = (int)Math.Round(avgTowCount, MidpointRounding.AwayFromZero),
             TotalTripsCount = totalTripsCount,
             TotalEvacuationsCount = totalEvacuationsCount
         };
         
         return summaryEvacuationStatistics;
    }

    public async Task<SummaryEvacuationStatisticsAdmin> GetSummaryEvacuationStatisticsForAdmin(DateOnly from, DateOnly to, CancellationToken cancellationToken)
    {
        var avgTowCount = await reader.Read<EvacuationStatistic>()
            .Where(x => x.Date >= from && x.Date <= to)
            .AverageAsync(x => x.TowTruckCount, cancellationToken);
         
        var totalTripsCount = await reader.Read<EvacuationStatistic>()
            .Where(x => x.Date >= from && x.Date <= to)
            .SumAsync(x => x.TripsCount, cancellationToken);
         
        var totalEvacuationsCount = await reader.Read<EvacuationStatistic>()
            .Where(x => x.Date >= from && x.Date <= to)
            .SumAsync(x => x.TowTruckCount, cancellationToken);
        
        var totalIncome = await reader.Read<EvacuationStatistic>()
            .Where(x => x.Date >= from && x.Date <= to)
            .SumAsync(x => x.Income, cancellationToken);

        var summaryEvacuationStatistics = new SummaryEvacuationStatisticsAdmin
        {
            StartDate = from,
            EndDate = to,
            AvgTowCount = (int)Math.Round(avgTowCount, MidpointRounding.AwayFromZero),
            TotalTripsCount = totalTripsCount,
            TotalIncome = totalIncome,
            TotalEvacuationsCount = totalEvacuationsCount
        };
         
        return summaryEvacuationStatistics;
    }
}