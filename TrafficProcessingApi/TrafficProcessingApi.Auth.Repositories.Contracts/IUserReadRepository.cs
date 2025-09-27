namespace TrafficProcessingApi.Auth.Repositories.Contracts;

/// <summary>
/// Репозиторий на чтение пользователей
/// </summary>
public interface IUserReadRepository
{
    /// <summary>
    /// Найти пользователя по логину и паролю
    /// </summary>
    Task<UserWithRole?> FindUserByAuthData(string login, string password, CancellationToken cancellationToken);
}