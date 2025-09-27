using System.Net.Http.Headers;
using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.Analytics.Entities;

public class TrafficLight : EntityBase
{
    public required string Adress { get; set; }
    
    public Guid TrafficLightTypeId { get; set; }
    public int Year { get; set; }
    
    public required string District { get; set; }
    
    public Guid TrafficLightStatusId { get; set; }
    
    public TrafficLightType TrafficLightType { get; set; }
    
    public TrafficLightStatus TrafficLightStatus { get; set; }
}