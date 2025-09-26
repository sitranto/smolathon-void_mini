namespace TrafficProcessingApi.Analytics.Services.Contracts.Models.FineStatistic;

public class SummaryGroupModel
{
    public int ViolationsSummary { get; set; }

    public int ResolutionsSummary { get; set; }

    public DateOnly From { get; set; }

    public DateOnly To { get; set; }
    
}