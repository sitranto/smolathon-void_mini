using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

/// <summary>
/// Конфигурация связи материал-ресурс
/// </summary>
public class MaterialResourceConfiguration : IContentManagerConfiguration, IEntityTypeConfiguration<MaterialResource>
{
    public void Configure(EntityTypeBuilder<MaterialResource> builder)
    {
        builder.ToTable("MaterialResource");
        
        builder
            .HasOne(x => x.Resource)
            .WithMany()
            .HasForeignKey(x => x.ResourceId);
        
        builder
            .HasOne(x => x.Material)
            .WithMany()
            .HasForeignKey(x => x.MaterialId);
    }
}