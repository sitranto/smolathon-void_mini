using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.Analytics.Entities;

public class TrafficLightStatus : EntityBase
{
    public required string Name { get; set; }
}