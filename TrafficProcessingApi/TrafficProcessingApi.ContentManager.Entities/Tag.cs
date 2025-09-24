using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Сущность тега
/// </summary>
public class Tag : EntityBase
{
    /// <summary>
    /// Название
    /// </summary>
    public string Name { get; set; } = string.Empty;
}