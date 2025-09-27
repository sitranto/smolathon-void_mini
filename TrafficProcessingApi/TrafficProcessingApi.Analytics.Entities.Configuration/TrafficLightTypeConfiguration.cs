using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.Analytics.Entities.Configuration;

public class TrafficLightTypeConfiguration : IEntityTypeConfiguration<TrafficLightType>, IAnalyticsEntityConfiguration
{
    public void Configure(EntityTypeBuilder<TrafficLightType> builder)
    {
        builder.ToTable("TrafficLightType");
    }
}