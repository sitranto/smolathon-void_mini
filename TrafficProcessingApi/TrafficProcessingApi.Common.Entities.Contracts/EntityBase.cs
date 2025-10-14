namespace TrafficProcessingApi.Common.Entities.Contracts;

/// <summary>
/// Базовый класс сущности БД
/// </summary>
public abstract class EntityBase : IEntityWithId
{
    public Guid Id { get; set; } = Guid.NewGuid();
}