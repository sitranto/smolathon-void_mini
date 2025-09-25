using AutoMapper;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;
using TrafficProcessingApi.ContentManager.Web.Models;

namespace TrafficProcessingApi.ContentManager.Web;

public class ContentManagerWebProfile : Profile
{
    public ContentManagerWebProfile()
    {
        CreateMap<TextContentModel, TextContentApiModel>(MemberList.Destination).ReverseMap();
    }
}