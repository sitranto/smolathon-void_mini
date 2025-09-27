namespace TrafficProcessingApi.Analytics.Services.Contracts.Models.FineStatistic;

public class FineStatisticModel
{
    public Guid Id { get; set; }
    
    public DateOnly Date { get; set; }

    public int ViolationsCount { get; set; }

    public int ResolutionCount { get; set; }

    public decimal TotalAmount { get; set; }

    public decimal CollectedAmount { get; set; }
}