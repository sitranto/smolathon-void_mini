using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.Analytics.Entities;

public class EvacuationStatistic : EntityBase
{
    public DateOnly Date { get; set; }
    
    public int TowTruckCount  { get; set; }
    
    public int TripsCount  { get; set; }
    
    public int EvacuationsCount  { get; set; }
    
    public decimal Income  { get; set; }
}