namespace TrafficProcessingApi.Analytics.Services.Contracts.Models;

public class TrafficLightAddModel
{
    public required string Adress { get; set; }

    public int Year { get; set; }

    public required string District { get; set; }

    public Guid TrafficLightStatus { get; set; }

    public Guid TrafficLightType { get; set; }

}