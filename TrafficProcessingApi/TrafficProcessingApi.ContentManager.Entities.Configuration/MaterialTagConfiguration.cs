using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

/// <summary>
/// Конфигурация связи материал-тег
/// </summary>
public class MaterialTagConfiguration : IEntityTypeConfiguration<MaterialTag>, IContentManagerConfiguration
{
    public void Configure(EntityTypeBuilder<MaterialTag> builder)
    {
        builder.ToTable("MaterialTag");

        builder
            .HasOne(x => x.Material)
            .WithMany()
            .HasForeignKey(x => x.MaterialId);
        
        builder
            .HasOne(x => x.Tag)
            .WithMany()
            .HasForeignKey(x => x.TagId);
        
        
    }
}