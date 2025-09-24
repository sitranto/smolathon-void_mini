using TrafficProcessingApi.Auth.Services.Contracts.Models;

namespace TrafficProcessingApi.Auth.Services.Contracts;

/// <summary>
/// Генератор JWT-токенов
/// </summary>
public interface ITokenGenerator
{
    /// <summary>
    /// Сгенерировать токен для запроса на вход
    /// </summary>
    public Task<string> GenerateToken(LoginRequest login, CancellationToken cancellationToken);
}