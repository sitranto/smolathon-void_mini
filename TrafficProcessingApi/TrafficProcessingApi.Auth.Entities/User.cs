using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.Auth.Entities;

/// <summary>
/// Сущность пользователя
/// </summary>
public class User : EntityBase
{
    /// <summary>
    /// Логин пользователя
    /// </summary>
    public required string Login { get; set; }

    /// <summary>
    /// Хэш пароля
    /// </summary>
    public required string PasswordHash { get; set; }

    /// <summary>
    /// Идентификатор роли
    /// </summary>
    public Guid RoleId { get; set; }

    /// <summary>
    /// Навигационное свойство роли пользователя
    /// </summary>
    public required Role Role { get; set; }
}