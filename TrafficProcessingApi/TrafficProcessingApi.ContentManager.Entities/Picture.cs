using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

public class Picture : EntityBase
{
    public required string Name { get; set; }
}