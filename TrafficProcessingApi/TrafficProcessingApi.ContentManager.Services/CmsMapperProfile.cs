using AutoMapper;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;

namespace TrafficProcessingApi.ContentManager.Services;

public class CmsMapperProfile : Profile
{
    public CmsMapperProfile()
    {
        CreateMap<Resource, ResourceModel>(MemberList.Destination).ReverseMap();
    }
}