using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using TrafficProcessingApi.Auth.Repositories.Contracts;
using TrafficProcessingApi.Auth.Services.Contracts;
using TrafficProcessingApi.Auth.Services.Contracts.Exceptions;
using TrafficProcessingApi.Auth.Services.Contracts.Models;

namespace TrafficProcessingApi.Auth.Services;

public class TokenGenerator(TokenGeneratorOptions options, IUserReadRepository userReadRepository) : ITokenGenerator
{
    async Task<string> ITokenGenerator.GenerateToken(LoginRequest request, CancellationToken cancellationToken)
    {

        var user = await userReadRepository.FindUserByAuthData(request.Login, request.Password, cancellationToken)
                   ?? throw new AuthAccessException();
        
        var claims = new List<Claim>
        {
            new(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new("Login", user.Login),
            new(ClaimTypes.Role, user.Role.Name),
        };

        var jwt = new JwtSecurityToken(
            expires: DateTime.UtcNow.Add(options.ExpirationSeconds),
            claims: claims,
            signingCredentials: new SigningCredentials(new SymmetricSecurityKey(Encoding.UTF8.GetBytes(options.SecretKey)),
                SecurityAlgorithms.HmacSha256)
        );
        
        var  encodedJwt = new JwtSecurityTokenHandler().WriteToken(jwt);
        
        return encodedJwt;
    }
}