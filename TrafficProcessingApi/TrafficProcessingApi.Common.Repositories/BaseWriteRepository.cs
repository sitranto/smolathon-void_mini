using System.Diagnostics.CodeAnalysis;
using TrafficProcessingApi.Common.Context.Contracts;
using TrafficProcessingApi.Common.Entities.Contracts;
using TrafficProcessingApi.Common.Repositories.Contracts;

namespace TrafficProcessingApi.Common.Repositories;

/// <summary>
/// Базовый класс репозитория записи данных
/// </summary>
public abstract class BaseWriteRepository<T, TContext> : IDbWriter<T> 
    where T : class
    where TContext : IWriter
{
    private readonly TContext writer;

    /// <summary>
    /// Конструктор
    /// </summary>
    protected BaseWriteRepository(TContext writer)
    {
        this.writer = writer;
    }

    /// <inheritdoc cref="IDbWriter{T}"/>
    public virtual void Add([NotNull] T entity)
    {
        if (entity is IEntityWithId entityWithId &&
            entityWithId.Id == Guid.Empty)
        {
            entityWithId.Id = Guid.NewGuid();
        }
        writer.Add(entity);
    }

    /// <inheritdoc cref="IDbWriter{T}"/>
    public void Update([NotNull] T entity)
    {
        writer.Update(entity);
    }

    /// <inheritdoc cref="IDbWriter{T}"/>
    public void Delete([NotNull] T entity)
    {
        writer.Delete(entity);
    }
}
