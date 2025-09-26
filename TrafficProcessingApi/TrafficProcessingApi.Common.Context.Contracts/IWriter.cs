using System.Diagnostics.CodeAnalysis;

namespace TrafficProcessingApi.Common.Context.Contracts;

/// <summary>
/// Интерфейс создания и модификации записей в контексте Specular
/// </summary>
public interface IWriter
{
    /// <summary>
    /// Добавить новую запись
    /// </summary>
    void Add<TEntity>([NotNull] TEntity entity) where TEntity : class;

    /// <summary>
    /// Изменить запись
    /// </summary>
    void Update<TEntity>([NotNull] TEntity entity) where TEntity : class;

    /// <summary>
    /// Удалить запись
    /// </summary>
    void Delete<TEntity>([NotNull] TEntity entity) where TEntity : class;
}
