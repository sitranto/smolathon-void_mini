using AutoMapper;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;

namespace TrafficProcessingApi.ContentManager.Services;

public class ContentManagerServicesMapperProfile : Profile
{
    public ContentManagerServicesMapperProfile()
    {
        CreateMap<Resource, ResourceModel>(MemberList.Destination).ReverseMap();
        CreateMap<TextContent, TextContentModel>(MemberList.Destination)
            .ForMember(x => x.Name, opt => opt.MapFrom(x => x.Id))
            .ReverseMap();
    }
}