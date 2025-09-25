using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

/// <summary>
/// Конфигурация сущности типа материала
/// </summary>
public class MaterialTypeConfiguration : IEntityTypeConfiguration<MaterialType>, IContentManagerConfiguration
{
    public void Configure(EntityTypeBuilder<MaterialType> builder)
    {
        builder.ToTable("MaterialType");
    }
}