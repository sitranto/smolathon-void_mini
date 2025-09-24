namespace TrafficProcessingApi.Auth.Services.Contracts.Models;

/// <summary>
/// Настройки генерации JWT-токенов
/// </summary>
public class TokenGeneratorOptions
{
    /// <summary>
    /// Ключ для создания токена
    /// </summary>
    public required string SecretKey { get; init; }
    
    /// <summary>
    /// Время жизни токена в секундах
    /// </summary>
    public required TimeSpan ExpirationSeconds { get; init; }
}
