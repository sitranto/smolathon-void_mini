using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TrafficProcessingApi.Analytics.Entities;

namespace TrafficProcessingApi.Entities.Configuration;

public class FineStatisticConfiguration : IAnalyticsEntityConfiguration, IEntityTypeConfiguration<FineStatistic>
{
    public void Configure(EntityTypeBuilder<FineStatistic> builder)
    {
        builder.ToTable("FineStatistic");
    }
}