using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Сущность типа материала
/// </summary>
public class MaterialType : EntityBase
{
    /// <summary>
    /// Название
    /// </summary>
    public required string Name { get; set; }
}