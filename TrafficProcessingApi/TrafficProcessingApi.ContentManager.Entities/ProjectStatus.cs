using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Статус проекта
/// </summary>
public class ProjectStatus : EntityBase
{
    /// <summary>
    /// Название
    /// </summary>
    public required string Name { get; set; }
}