namespace TrafficProcessingApi.Analytics.Repositories.Contracts.Models;

public class SummaryGroup
{
    public int ViolationsSummary { get; set; }

    public int ResolutionsSummary { get; set; }

    public DateOnly From { get; set; }

    public DateOnly To { get; set; }
}