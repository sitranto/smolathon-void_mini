using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using TrafficProcessingApi.Analytics.Entities;

namespace TrafficProcessingApi.Entities.Configuration;

public class AccidentStatisticsConfiguration : IAnalyticsEntityConfiguration, IEntityTypeConfiguration<AccidentStatistics>
{
    public void Configure(EntityTypeBuilder<AccidentStatistics> builder)
    {
        builder.ToTable("AccidentStatistics");
        
        builder.HasOne(x => x.District).WithMany().HasForeignKey(x => x.DistrictId);
    }
}