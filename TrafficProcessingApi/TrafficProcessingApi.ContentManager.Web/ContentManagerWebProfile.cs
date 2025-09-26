using AutoMapper;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Materials;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.ResourceModels;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Vacancies;
using TrafficProcessingApi.ContentManager.Web.Models;

namespace TrafficProcessingApi.ContentManager.Web;

/// <summary>
/// Профиль автомаппера для контроллеров CMS
/// </summary>
public class ContentManagerWebProfile : Profile
{
    /// <summary>
    /// ctor
    /// </summary>
    public ContentManagerWebProfile()
    {
        CreateMap<TextContentModel, TextContentApiModel>(MemberList.Destination).ReverseMap();
        CreateMap<AddResourceRequest,AddResourceModel >(MemberList.Destination)
            .ForMember(x => x.FileStream, opt 
                    => opt.MapFrom(x => x.File.OpenReadStream()))
            .ForMember(x => x.FileName, opt 
                => opt.MapFrom(x => x.File.FileName))
            .ForMember(x => x.MimeType, opt 
                => opt.MapFrom(x => x.File.ContentType));

        CreateMap<AddMaterialRequest, AddMaterialModel>(MemberList.Destination);
        CreateMap<ProjectModel, ProjectApiModel>(MemberList.Destination);
        CreateMap<ProjectStatusModel, ProjectStatusApiModel>(MemberList.Destination);
        CreateMap<ProjectStatusCreateApiModel, ProjectStatusCreateModel>(MemberList.Destination);
        CreateMap<ProjectStatusCreateApiModel, ProjectStatusUpdateModel>(MemberList.Destination)
            .ForMember(x => x.Id, opt => opt.Ignore());
        CreateMap<ProjectCreateApiModel, ProjectCreateModel>(MemberList.Destination);
        CreateMap<ProjectCreateApiModel, ProjectUpdateModel>(MemberList.Destination)
            .ForMember(x => x.Id, opt => opt.Ignore());
        
        CreateMap<AddMaterialRequest, UpdateMaterialModel>(MemberList.Destination)
            .ForMember(x => x.Id, opt => opt.Ignore());

        CreateMap<AddVacancyRequest, VacancyCreateModel>(MemberList.Destination);
        CreateMap<UpdateVacancyRequest, VacancyUpdateModel>(MemberList.Destination);
    }
}