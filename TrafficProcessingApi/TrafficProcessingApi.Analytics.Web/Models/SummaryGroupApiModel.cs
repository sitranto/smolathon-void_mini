namespace TrafficProcessingApi.Analytics.Web.Models;

/// <summary>
/// API-модель суммарной информации по периоду штрафов
/// </summary>
public class SummaryGroupApiModel
{
    public int ViolationsSummary { get; set; }

    public int ResolutionsSummary { get; set; }

    public DateOnly From { get; set; }

    public DateOnly To { get; set; }
    
}