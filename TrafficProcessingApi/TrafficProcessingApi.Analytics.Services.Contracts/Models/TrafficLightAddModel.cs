namespace TrafficProcessingApi.Analytics.Services.Contracts.Models;

public class TrafficLightAddModel
{
    public required string Adress { get; set; }

    public int Year { get; set; }

    public Guid TrafficLightStatusId { get; set; }

    public Guid TrafficLightTypeId { get; set; }

}