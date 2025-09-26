using TrafficProcessingApi.Analytics.Entities;

namespace TrafficProcessingApi.Analytics.Repositories.Contracts.Models;

public class FineStatisticSummary
{
    public required List<FineStatistic> Statistics { get; set; }

    public required SummaryGroup Summary { get; set; }
}