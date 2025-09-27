using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Metadata.Conventions.Infrastructure;

namespace TrafficProcessingApi.Analytics.Entities.Configuration;

public class TrafficLightConfiguration : IEntityTypeConfiguration<TrafficLight>, IAnalyticsEntityConfiguration
{
    public void Configure(EntityTypeBuilder<TrafficLight> builder)
    {
        builder.ToTable("TrafficLight");

        builder
            .HasOne(x => x.TrafficLightStatus)
            .WithMany()
            .HasForeignKey(x => x.TrafficLightStatusId);

        builder
            .HasOne(x => x.TrafficLightType)
            .WithMany()
            .HasForeignKey(x => x.TrafficLightTypeId);
    }
}