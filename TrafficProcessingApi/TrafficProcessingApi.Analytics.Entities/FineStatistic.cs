using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.Analytics.Entities;

public class FineStatistic : EntityBase
{
    public DateOnly Date { get; set; }

    public int ViolationsCount { get; set; }

    public int ResolutionCount { get; set; }

    public decimal TotalAmount { get; set; }

    public decimal CollectedAmount { get; set; }
}