using Microsoft.EntityFrameworkCore;

namespace TrafficProcessingApi.Common.Context;

public abstract class DbContextBase(DbContextOptions options) : DbContext(options)
{
    protected virtual Task SeedDatabase() => Task.CompletedTask;
    
    public async Task MigrateAsync()
    {
        await Database.EnsureDeletedAsync();
        await Database.MigrateAsync();
        await SeedDatabase();
    }
}