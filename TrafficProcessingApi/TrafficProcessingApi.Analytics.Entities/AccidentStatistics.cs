using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.Analytics.Entities;

public class AccidentStatistics : EntityBase
{
    public int Year { get; set; }

    public int Month { get; set; }

    public int InjuredCount { get; set; }

    public int FatalitiesCount { get; set; }

    public int AccidentCount { get; set; }

    public required District District { get; set; }

    public Guid DistrictId { get; set; }
}