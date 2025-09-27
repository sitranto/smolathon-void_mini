using TrafficProcessingApi.Auth.Entities;

namespace TrafficProcessingApi.Auth.Repositories.Contracts;

public class UserWithRole
{
    /// <summary>
    /// Идентификатор пользователя
    /// </summary>
    public Guid Id { get; set; }
    
    /// <summary>
    /// Логин пользователя
    /// </summary>
    public required string Login { get; set; }

    /// <summary>
    /// Хэш пароля
    /// </summary>
    public required string PasswordHash { get; set; }
    
    /// <summary>
    /// Роль пользователя
    /// </summary>
    public required Role Role { get; set; }
}