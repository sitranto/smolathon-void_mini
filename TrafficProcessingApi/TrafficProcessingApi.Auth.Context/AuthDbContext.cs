using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Auth.Context.Contracts;
using TrafficProcessingApi.Auth.Entities;
using TrafficProcessingApi.Auth.Entities.Configurations;
using TrafficProcessingApi.Common.Context;
using TrafficProcessingApi.Common.Core.Contracts;

namespace TrafficProcessingApi.Auth.Context;

public class AuthDbContext(DbContextOptions<AuthDbContext> options)
    : DbContextBase<IAuthEntityConfiguration>(options),
        IAuthReader,
        IAuthWriter,
        IAuthUnitOfWork
{
    protected override async Task SeedDatabase()
    {
        var adminRole = new Role { Name = IdentityConstants.AdminRole };
        var editorRole = new Role { Name = IdentityConstants.EditorRole };
        User[] users =
        [
            new() { Login = "admin", PasswordHash = "admin", Role = adminRole },
            new() { Login = "editor", PasswordHash = "editor", Role = editorRole }
        ];
        var values = users.Cast<object>().Concat([adminRole, editorRole]);
        AddRange(values);
        await SaveChangesAsync();
    }
}