namespace TrafficProcessingApi.Analytics.Web.Models;

/// <summary>
/// Модель для импорта штрафов
/// </summary>
public class FineStatisticImportApiModel
{
    public DateOnly Date { get; set; }

    public int ViolationsCount { get; set; }

    public int ResolutionCount { get; set; }

    public decimal TotalAmount { get; set; }

    public decimal CollectedAmount { get; set; }
}