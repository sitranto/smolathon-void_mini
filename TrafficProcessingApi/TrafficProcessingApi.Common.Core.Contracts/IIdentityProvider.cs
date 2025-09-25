namespace TrafficProcessingApi.Common.Core.Contracts;

/// <summary>
/// Сервис для получения информации об авторизованном пользователе
/// </summary>
public interface IIdentityProvider
{
    public string? Role { get; }
}