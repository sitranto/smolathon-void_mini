namespace TrafficProcessingApi.Auth.Web.Models;

/// <summary>
/// Модель запроса на вход
/// </summary>
public class LoginApiRequest
{
    /// <summary>
    /// Логин для входа
    /// </summary>
    public required string Login { get; set; }

    /// <summary>
    /// Пароль
    /// </summary>
    public required string Password { get; set; }
}