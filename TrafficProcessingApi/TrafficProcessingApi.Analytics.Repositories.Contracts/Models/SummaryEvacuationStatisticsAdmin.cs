namespace TrafficProcessingApi.Analytics.Repositories.Contracts.Models;

public class SummaryEvacuationStatisticsAdmin : SummaryEvacuationStatistics
{
    /// <summary>
    /// Общий доход
    /// </summary>
    public required decimal TotalIncome {get;set;}
}