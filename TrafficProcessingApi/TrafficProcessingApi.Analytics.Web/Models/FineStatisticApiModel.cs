namespace TrafficProcessingApi.Analytics.Web.Models;

/// <summary>
/// API-модель статистики штрафов за день
/// </summary>
public class FineStatisticApiModel
{
    public Guid Id { get; set; }
    
    public DateOnly Date { get; set; }

    public int ViolationsCount { get; set; }

    public int ResolutionCount { get; set; }

    public decimal TotalAmount { get; set; }

    public decimal CollectedAmount { get; set; }
}