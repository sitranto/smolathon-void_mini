using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

public class EmploymentType : EntityBase
{
    public required string Name { get; set; }
}