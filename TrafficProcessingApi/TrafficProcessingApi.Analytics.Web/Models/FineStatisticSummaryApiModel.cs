namespace TrafficProcessingApi.Analytics.Web.Models;

/// <summary>
/// API-модель информации по штрафам
/// </summary>
public class FineStatisticSummaryApiModel
{
    /// <summary>
    /// Список статистик штрафов по дням
    /// </summary>
    public List<FineStatisticApiModel> Statistics { get; set; }

    /// <summary>
    /// Суммарная информация
    /// </summary>
    public SummaryGroupApiModel Summary { get; set; }
}