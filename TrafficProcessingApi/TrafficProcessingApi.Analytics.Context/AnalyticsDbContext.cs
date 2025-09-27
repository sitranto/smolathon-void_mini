using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Analytics.Context.Contracts;
using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Entities.Configuration;
using TrafficProcessingApi.Common.Context;

namespace TrafficProcessingApi.Analytics.Context;

public class AnalyticsDbContext(DbContextOptions<AnalyticsDbContext> options)
    : DbContextBase<IAnalyticsEntityConfiguration>(options),
        IAnalyticsReader,
        IAnalyticsUnitOfWork,
        IAnalyticsWriter
{
    protected override async Task SeedDatabase()
    {
        TrafficLightType[] trafficLightTypes =
        [
            new() { Name = "T.1" },
            new() { Name = "T.2" },
            new() { Name = "T.3" },
            new() { Name = "T.7" },
            new() { Name = "П.1" },
            new() { Name = "П.2" }
        ];

        TrafficLightStatus[] trafficLightStatuses =
        [
            new() { Name = "Активный" },
            new() { Name = "В отпуске" },
            new() { Name = "Обслуживается" }
        ];

        var values = trafficLightTypes.Cast<object>().Concat(trafficLightStatuses);
        AddRange(values);
        await SaveChangesAsync();
    }
}