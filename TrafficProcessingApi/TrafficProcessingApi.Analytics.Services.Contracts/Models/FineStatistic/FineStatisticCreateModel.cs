namespace TrafficProcessingApi.Analytics.Services.Contracts.Models.FineStatistic;

public class FineStatisticCreateModel
{
    public DateOnly Date { get; set; }

    public int ViolationsCount { get; set; }

    public int ResolutionCount { get; set; }

    public decimal TotalAmount { get; set; }

    public decimal CollectedAmount { get; set; }
}