using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

/// <summary>
/// Конфигурация связи материал-ресурс
/// </summary>
public class MaterialPictureConfiguration : IContentManagerConfiguration, IEntityTypeConfiguration<MaterialPicture>
{
    public void Configure(EntityTypeBuilder<MaterialPicture> builder)
    {
        builder.ToTable("MaterialResource");
        
        builder
            .HasOne(x => x.Picture)
            .WithMany()
            .HasForeignKey(x => x.PictureId);
        
        builder
            .HasOne(x => x.Material)
            .WithMany()
            .HasForeignKey(x => x.MaterialId);
    }
}