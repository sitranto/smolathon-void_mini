using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

public class ProjectStatusConfiguration : IContentManagerConfiguration, IEntityTypeConfiguration<ProjectStatus>
{
    public void Configure(EntityTypeBuilder<ProjectStatus> builder)
    {
        builder.ToTable(nameof(ProjectStatus));
    }
}