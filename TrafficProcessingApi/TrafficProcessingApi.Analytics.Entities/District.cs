using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.Analytics.Entities;

/// <summary>
/// Район
/// </summary>
public class District : EntityBase
{
    /// <summary>
    /// Название
    /// </summary>
    public required string Name { get; set; }
}