using TrafficProcessingApi.Analytics.Entities;

namespace TrafficProcessingApi.Analytics.Repositories.Specs;

public static class FineStatisticSpecs
{
    public static IQueryable<FineStatistic> ByRange(this IQueryable<FineStatistic> statistics, DateOnly from, DateOnly to)
        => statistics.Where(x => x.Date >= from && x.Date <= to);
}