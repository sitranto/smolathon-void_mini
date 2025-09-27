using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Analytics.Context.Contracts;
using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts;
using TrafficProcessingApi.Analytics.Repositories.Contracts.Models;
using TrafficProcessingApi.Analytics.Repositories.Specs;

namespace TrafficProcessingApi.Analytics.Repositories;

public class FineStatisticReadRepository(IAnalyticsReader reader) : IFineStatisticReadRepository, IAnalyticsRepositoriesAnchor
{
    async Task<FineStatisticSummary> IFineStatisticReadRepository.GetForDateRange(DateOnly from, DateOnly to,
        CancellationToken cancellationToken)
    {
        var statistics = await reader.Read<FineStatistic>()
            .ByRange(from, to)
            .ToListAsync(cancellationToken);

        var resolutionsSum = await reader.Read<FineStatistic>()
            .ByRange(from, to)
            .SumAsync(x => x.ResolutionCount, cancellationToken);

        var violationsSum = await reader.Read<FineStatistic>()
            .ByRange(from, to)
            .SumAsync(x => x.ViolationsCount, cancellationToken);

        var summary = new SummaryGroup
        {
            From = from,
            To = to,
            ResolutionsSummary = resolutionsSum,
            ViolationsSummary = violationsSum
        };

        return new()
        {
            Statistics = statistics,
            Summary = summary
        };
    }

    Task<FineStatistic?> IFineStatisticReadRepository.GetById(Guid id, CancellationToken cancellationToken)
        => reader.Read<FineStatistic>().SingleOrDefaultAsync(x => x.Id == id, cancellationToken);

    public Task<FineStatistic?> GetByDate(DateOnly date, CancellationToken cancellationToken)
        => reader.Read<FineStatistic>().SingleOrDefaultAsync(x => x.Date == date, cancellationToken);
}