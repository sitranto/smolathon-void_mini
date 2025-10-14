namespace TrafficProcessingApi.Common.Entities.Contracts;

public interface IEntityWithId
{
    /// <summary>
    /// Уникальный идентификатор сущности
    /// </summary>
    public Guid Id { get; set; }
}