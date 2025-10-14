using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

public class PictureConfiguration : IEntityTypeConfiguration<Picture>, IContentManagerConfiguration
{
    public void Configure(EntityTypeBuilder<Picture> builder)
    {
        builder.ToTable("Picture");
        
        builder.HasIndex(x => x.Name).IsUnique();
    }
}