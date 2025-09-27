using AutoMapper;
using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts.Models;
using TrafficProcessingApi.Analytics.Services.Contracts.Models;
using TrafficProcessingApi.Analytics.Services.Contracts.Models.FineStatistic;

namespace TrafficProcessingApi.Analytics.Services;

public class AnalyticsServiceProfile : Profile
{
    public AnalyticsServiceProfile()
    {
        CreateMap<SummaryGroup, SummaryGroupModel>(MemberList.Destination);
        CreateMap<FineStatistic, FineStatisticModel>(MemberList.Destination);
        CreateMap<FineStatisticSummary, FineStatisticSummaryModel>(MemberList.Destination);
        CreateMap<FineStatisticCreateModel, FineStatistic>(MemberList.Source);
        CreateMap<TrafficLight, TrafficLightModel>(MemberList.Destination);
        CreateMap<TrafficLightAddModel, TrafficLight>(MemberList.Source);
        CreateMap<SummaryEvacuationStatistics, SummaryEvacuationStatisticsModel>(MemberList.Source);
        CreateMap<SummaryEvacuationStatisticsAdmin, SummaryEvacuationStatisticsAdminModel>(MemberList.Source);
    }
}