namespace TrafficProcessingApi.Auth.Services.Contracts.Models;

/// <summary>
/// Настройки генерации JWT-токенов
/// </summary>
public class TokenGeneratorOptions
{
    /// <summary>
    /// Ключ для создания токена
    /// </summary>
    public required string Secret { get; init; }
    
    /// <summary>
    /// Время жизни токена в секундах
    /// </summary>
    public required int ExpirationSeconds { get; init; }
}
