using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Auth.Context.Contracts;
using TrafficProcessingApi.Auth.Entities;
using TrafficProcessingApi.Auth.Repositories.Contracts;

namespace TrafficProcessingApi.Auth.Repositories;

/// <inheritdoc cref="IUserReadRepository"/>
public class UserReadRepository(IAuthReader reader) : IUserReadRepository, IAuthRepositoriesAnchor
{
    Task<UserWithRole?> IUserReadRepository.FindUserByAuthData(string login, string password, CancellationToken cancellationToken)
        => reader.Read<User>()
            .Select(x => new UserWithRole
            {
                Id = x.Id,
                Login = x.Login,
                PasswordHash = x.PasswordHash,
                Role = x.Role
            })
            .SingleOrDefaultAsync(x => x.Login == login && x.PasswordHash == password, cancellationToken);
}