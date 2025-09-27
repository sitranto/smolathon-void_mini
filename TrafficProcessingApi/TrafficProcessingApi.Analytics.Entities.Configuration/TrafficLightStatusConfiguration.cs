using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.Analytics.Entities.Configuration;

public class TrafficLightStatusConfiguration : IEntityTypeConfiguration<TrafficLightStatus>, IAnalyticsEntityConfiguration
{
    public void Configure(EntityTypeBuilder<TrafficLightStatus> builder)
    {
        builder.ToTable("TrafficLightStatus");
    }
}