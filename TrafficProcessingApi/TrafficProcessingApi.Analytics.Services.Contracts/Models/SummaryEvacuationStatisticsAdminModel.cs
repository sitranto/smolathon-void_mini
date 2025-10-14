namespace TrafficProcessingApi.Analytics.Services.Contracts.Models;

public class SummaryEvacuationStatisticsAdminModel : SummaryEvacuationStatisticsModel
{
    /// <summary>
    /// Общий доход
    /// </summary>
    public required decimal TotalIncome {get;set;}
}