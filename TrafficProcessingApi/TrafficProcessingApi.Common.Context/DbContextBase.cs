using System.Diagnostics.CodeAnalysis;
using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Common.Context.Contracts;
using TrafficProcessingApi.Common.Context.Extensions;

namespace TrafficProcessingApi.Common.Context;

/// <summary>
/// Базовый класс контекста для доступа к базам данных
/// </summary>
public abstract class DbContextBase<TConfigurationsAnchor> : DbContextBase, IReader, IWriter, IUnitOfWork
{
    public DbContextBase(DbContextOptions options)
        : base(options)
    {
        AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);
        AppContext.SetSwitch("Npgsql.DisableDateTimeInfinityConversions", true);
    }

    /// <inheritdoc />
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.ApplyAllConfigurations(typeof(TConfigurationsAnchor));
    }

    IQueryable<TEntity> IReader.Read<TEntity>() => base.Set<TEntity>()
            .AsNoTracking()
            .AsQueryable();

    void IWriter.Add<TEntity>([NotNull] TEntity entity) => base.Entry(entity).State = EntityState.Added;

    void IWriter.Update<TEntity>([NotNull] TEntity entity) => base.Entry(entity).State = EntityState.Modified;

    void IWriter.Delete<TEntity>([NotNull] TEntity entity) => base.Entry(entity).State = EntityState.Deleted;

    async Task<int> IUnitOfWork.SaveChangesAsync(CancellationToken cancellationToken)
    {
        var count = await base.SaveChangesAsync(cancellationToken);
        foreach (var entry in base.ChangeTracker.Entries().ToArray())
        {
            entry.State = EntityState.Detached;
        }

        return count;
    }
}