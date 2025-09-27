using AutoMapper;
using TrafficProcessingApi.Analytics.Services.Contracts.Models;
using TrafficProcessingApi.Analytics.Services.Contracts.Models.FineStatistic;
using TrafficProcessingApi.Analytics.Web.Models;

namespace TrafficProcessingApi.Analytics.Web;

/// <summary>
/// Профиль автомаппера
/// </summary>
public class AnalyticsWebProfile : Profile
{
    /// <summary>
    /// ctor
    /// </summary>
    public AnalyticsWebProfile()
    {
        CreateMap<SummaryGroupModel, SummaryGroupApiModel>(MemberList.Destination);
        CreateMap<FineStatisticModel, FineStatisticApiModel>(MemberList.Destination);
        CreateMap<FineStatisticSummaryModel, FineStatisticSummaryApiModel>(MemberList.Destination);
        CreateMap<FineStatisticCreateApiModel, FineStatisticCreateModel>(MemberList.Destination);
        CreateMap<FineStatisticCreateApiModel, FineStatisticUpdateModel>(MemberList.Destination)
            .ForMember(x => x.Id, opt 
                => opt.Ignore());
        CreateMap<AddTrafficLightRequest, TrafficLightAddModel>(MemberList.Destination);
        CreateMap<UpdateTrafficLightRequest, TrafficLightUpdateModel>(MemberList.Destination);
    }
}