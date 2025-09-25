using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Статус проекта
/// </summary>
public class ProjectStatus : EntityBase
{
    public required string Name { get; set; }
}