using AutoMapper;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Models;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;

namespace TrafficProcessingApi.ContentManager.Services;

public class ContentManagerServicesMapperProfile : Profile
{
    public ContentManagerServicesMapperProfile()
    {
        CreateMap<Resource, ResourceModel>(MemberList.Destination).ReverseMap();
        CreateMap<TextContent, TextContentModel>(MemberList.Destination)
            .ForMember(x => x.Name, opt => opt.MapFrom(x => x.Id))
            .ReverseMap();
        CreateMap<ProjectCreateModel, Project>(MemberList.Source);
        CreateMap<ProjectDbModel, ProjectModel>(MemberList.Destination);
        CreateMap<ProjectStatus, ProjectStatusModel>(MemberList.Destination);
        CreateMap<ProjectStatusCreateModel, ProjectStatus>(MemberList.Source);
    }
}