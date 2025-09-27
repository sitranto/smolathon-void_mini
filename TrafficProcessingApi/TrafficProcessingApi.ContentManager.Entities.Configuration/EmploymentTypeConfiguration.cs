using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

public class EmploymentTypeConfiguration : IEntityTypeConfiguration<EmploymentType>, IContentManagerConfiguration
{
    public void Configure(EntityTypeBuilder<EmploymentType> builder)
    {
        builder.ToTable("EmploymentType");
    }
}