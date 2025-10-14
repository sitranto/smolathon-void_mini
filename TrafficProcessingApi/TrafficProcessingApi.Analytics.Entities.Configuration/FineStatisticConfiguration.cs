using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.Analytics.Entities.Configuration;

public class FineStatisticConfiguration : IAnalyticsEntityConfiguration, IEntityTypeConfiguration<FineStatistic>
{
    public void Configure(EntityTypeBuilder<FineStatistic> builder)
    {
        builder.ToTable("FineStatistic");
    }
}