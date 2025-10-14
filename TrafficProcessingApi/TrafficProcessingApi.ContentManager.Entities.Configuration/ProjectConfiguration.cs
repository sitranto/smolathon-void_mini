using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

public class ProjectConfiguration : IContentManagerConfiguration, IEntityTypeConfiguration<Project>
{
    public void Configure(EntityTypeBuilder<Project> builder)
    {
        builder.ToTable(nameof(Project));

        builder.HasIndex(x => x.Name);
        
        builder.HasOne(x => x.ProjectStatus).WithMany().HasForeignKey(x => x.ProjectStatusId);
        builder.HasOne<Picture>().WithMany().HasForeignKey(x => x.PictureId);
    }
}