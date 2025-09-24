using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Сущность материала
/// </summary>
public class MaterialType : EntityBase
{
    /// <summary>
    /// Название
    /// </summary>
    public string Name { get; set; } = string.Empty;
}