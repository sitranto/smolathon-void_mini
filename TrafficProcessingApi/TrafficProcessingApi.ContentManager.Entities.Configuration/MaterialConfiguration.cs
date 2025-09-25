using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

/// <summary>
/// Конфигурация сущности материала
/// </summary>
public class MaterialConfiguration : IContentManagerConfiguration, IEntityTypeConfiguration<Material>
{
    public void Configure(EntityTypeBuilder<Material> builder)
    {
        builder.ToTable("Material");
        
        builder.HasOne(x => x.MaterialType)
            .WithMany()
            .HasForeignKey(x => x.MaterialTypeId);
    }
}