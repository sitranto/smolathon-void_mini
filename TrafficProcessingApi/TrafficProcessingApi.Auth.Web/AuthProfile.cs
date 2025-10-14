using AutoMapper;
using TrafficProcessingApi.Auth.Services.Contracts.Models;
using TrafficProcessingApi.Auth.Web.Models;

namespace TrafficProcessingApi.Auth.Web;

/// <summary>
/// Профиль автомаппера для сервиса авторизации
/// </summary>
public class AuthProfile : Profile
{
    /// <summary>
    /// ctor
    /// </summary>
    public AuthProfile()
    {
        CreateMap<LoginApiRequest, LoginRequest>();
    }
}