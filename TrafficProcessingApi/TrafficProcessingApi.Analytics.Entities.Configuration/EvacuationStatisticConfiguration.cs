using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.Analytics.Entities.Configuration;

public class EvacuationStatisticConfiguration : IEntityTypeConfiguration<EvacuationStatistic>, IAnalyticsEntityConfiguration
{
    public void Configure(EntityTypeBuilder<EvacuationStatistic> builder)
    {
        builder.ToTable("EvacuationStatistic");
    }
}