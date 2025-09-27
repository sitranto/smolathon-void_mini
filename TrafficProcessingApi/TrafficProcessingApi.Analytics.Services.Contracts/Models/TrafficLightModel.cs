using TrafficProcessingApi.Analytics.Entities;

namespace TrafficProcessingApi.Analytics.Services.Contracts.Models;

public class TrafficLightModel
{
    public Guid Id { get; set; }
    
    public required string Adress { get; set; }
    
    public int Year { get; set; }
    
    public required string District { get; set; }
    
    public TrafficLightType TrafficLightType { get; set; }
    
    public TrafficLightStatus TrafficLightStatus { get; set; }
}