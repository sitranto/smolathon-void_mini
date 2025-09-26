using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;
using Microsoft.EntityFrameworkCore.Metadata.Conventions.Infrastructure;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

public class EducationConfiguration : IEntityTypeConfiguration<Education>, IContentManagerConfiguration
{
    public void Configure(EntityTypeBuilder<Education> builder)
    {
        builder.ToTable("Education");
        
    }
}