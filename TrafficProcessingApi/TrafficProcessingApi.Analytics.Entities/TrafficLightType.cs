using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.Analytics.Entities;

public class TrafficLightType : EntityBase
{
    public required string Name { get; set; }
}