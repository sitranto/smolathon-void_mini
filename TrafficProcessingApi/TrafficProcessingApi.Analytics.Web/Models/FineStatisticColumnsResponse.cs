namespace TrafficProcessingApi.Analytics.Web.Models;

/// <summary>
/// Модель со столбцами для импорта штрафов из таблиц
/// </summary>
public class FineStatisticColumnsResponse
{
    public List<string> Columns { get; set; }
}