using System.Security.Claims;
using Microsoft.AspNetCore.Http;
using TrafficProcessingApi.Common.Core.Contracts;

namespace TrafficProcessingApi.Common.Mvc.Implementations;

/// <inheritdoc />
public class IdentityProvider : IIdentityProvider
{
    public string? Role { get; private set; }

    public IdentityProvider(IHttpContextAccessor httpContextAccessor)
    {
        var claims = httpContextAccessor.HttpContext?.User.Claims.ToArray() ?? [];
        Role = claims.FirstOrDefault(c => c.Type == ClaimTypes.Role)?.Value;
    }
}