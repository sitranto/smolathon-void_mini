using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TrafficProcessingApi.Analytics.Entities;

namespace TrafficProcessingApi.Entities.Configuration;

public class DistrictConfiguration : IAnalyticsEntityConfiguration, IEntityTypeConfiguration<District>
{
    public void Configure(EntityTypeBuilder<District> builder)
    {
        builder.ToTable("District");
    }
}