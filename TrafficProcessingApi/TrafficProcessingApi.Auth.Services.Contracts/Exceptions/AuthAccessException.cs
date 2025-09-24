namespace TrafficProcessingApi.Auth.Services.Contracts.Exceptions;

/// <summary>
/// Ошибка доступа к действию
/// </summary>
public class AuthAccessException() : AuthException("У вас нет прав на выполнение действия");