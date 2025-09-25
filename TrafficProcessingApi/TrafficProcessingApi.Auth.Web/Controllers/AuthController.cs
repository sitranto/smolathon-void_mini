using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Auth.Services.Contracts;
using TrafficProcessingApi.Auth.Services.Contracts.Models;
using TrafficProcessingApi.Auth.Web.Models;
using TrafficProcessingApi.Common.Mvc.Attributes;

namespace TrafficProcessingApi.Auth.Web.Controllers;

/// <summary>
/// Контроллер для авторизации
/// </summary>
[ApiController]
[Route("[controller]")]
public class AuthController(ITokenGenerator tokenGenerator) : ControllerBase
{
    /// <summary>
    /// Авторизоваться
    /// </summary>
    [HttpPost("Login")]
    [ApiOk(typeof(Token))]
    [ApiForbidden]
    public async Task<IActionResult> Login(LoginApiRequest request, CancellationToken cancellationToken)
    {
        var mappedRequest = request.MapToLoginRequest();
        var token = await tokenGenerator.GenerateToken(mappedRequest, cancellationToken);

        return Ok(token);
    }
}