namespace TrafficProcessingApi.Analytics.Services.Contracts.Models.FineStatistic;

public class FineStatisticSummaryModel
{
    public List<FineStatisticModel> Statistics { get; set; }

    public SummaryGroupModel Summary { get; set; }
}