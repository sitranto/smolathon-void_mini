namespace TrafficProcessingApi.Analytics.Services.Contracts.Models;

public class SummaryEvacuationStatisticsModel
{
    /// <summary>
    /// Дата начала
    /// </summary>
    public DateOnly StartDate { get; set; }

    /// <summary>
    /// Крайняя дата
    /// </summary>
    public DateOnly EndDate { get; set; }
    
    /// <summary>
    /// Общее количество выездов
    /// </summary>
    public required int TotalTripsCount { get; set; }

    /// <summary>
    /// Среднее кол-во эвакуаторов на линии
    /// </summary>
    public required int AvgTowCount { get; set; }

    /// <summary>
    /// Общее количество эвакуаций
    /// </summary>
    public required int TotalEvacuationsCount { get; set; }
}