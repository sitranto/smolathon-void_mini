using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

/// <summary>
/// Конфигурация сущности ресурса
/// </summary>
public class ResourceConfiguration : IEntityTypeConfiguration<Resource>,  IContentManagerConfiguration
{
    public void Configure(EntityTypeBuilder<Resource> builder)
    {
        builder.ToTable("Resource");
        
        builder
            .HasIndex(r => r.Name)
            .IsUnique();
    }
}