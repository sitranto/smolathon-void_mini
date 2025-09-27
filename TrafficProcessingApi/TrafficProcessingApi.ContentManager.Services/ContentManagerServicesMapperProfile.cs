using System.Threading.Channels;
using AutoMapper;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Models;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Materials;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.ResourceModels;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Vacancies;

namespace TrafficProcessingApi.ContentManager.Services;

public class ContentManagerServicesMapperProfile : Profile
{
    public ContentManagerServicesMapperProfile()
    {
        CreateMap<Resource, ResourceModel>(MemberList.Destination).ReverseMap();
        CreateMap<TextContent, TextContentModel>(MemberList.Destination)
            .ForMember(x => x.Name, opt => opt.MapFrom(x => x.Id))
            .ReverseMap();

        CreateMap<Material, MaterialModel>(MemberList.Destination);

        CreateMap<AddMaterialModel, Material>(MemberList.Destination)
            .ForMember(x => x.CreatedDate, opt => opt.MapFrom(x => DateTime.UtcNow));
        CreateMap<ProjectCreateModel, Project>(MemberList.Source);
        CreateMap<ProjectDbModel, ProjectModel>(MemberList.Destination);
        CreateMap<ProjectStatus, ProjectStatusModel>(MemberList.Destination);
        CreateMap<ProjectStatusCreateModel, ProjectStatus>(MemberList.Source);
        
        CreateMap<Vacancy, VacancyModel>(MemberList.Destination).ReverseMap();
        CreateMap<VacancyCreateModel, Vacancy>(MemberList.Destination);

    }
}