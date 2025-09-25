using AutoMapper;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;
using TrafficProcessingApi.ContentManager.Web.Models;

namespace TrafficProcessingApi.ContentManager.Web;

public class ContentManagerWebProfile : Profile
{
    public ContentManagerWebProfile()
    {
        CreateMap<TextContentModel, TextContentApiModel>(MemberList.Destination).ReverseMap();
        CreateMap<AddResourceRequest,AddResourceModel >(MemberList.Destination)
            .ForMember(x => x.FileStream, opt 
                    => opt.MapFrom(x => x.File.OpenReadStream()))
            .ForMember(x => x.FileName, opt 
                => opt.MapFrom(x => x.File.FileName))
            .ForMember(x => x.MimeType, opt 
                => opt.MapFrom(x => x.File.ContentType));;
    }
}