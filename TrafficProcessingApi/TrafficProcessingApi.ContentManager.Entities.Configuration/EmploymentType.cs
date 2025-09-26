using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

public class EmploymentType : IEntityTypeConfiguration<Education>, IContentManagerConfiguration
{
    public void Configure(EntityTypeBuilder<Education> builder)
    {
        builder.ToTable("Education");
    }
}