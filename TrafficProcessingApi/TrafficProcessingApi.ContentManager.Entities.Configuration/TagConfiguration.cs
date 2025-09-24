using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

/// <summary>
/// Конфигурация сущности тега
/// </summary>
public class TagConfiguration :  IEntityTypeConfiguration<Tag>, IContentManagerConfiguration
{
    public void Configure(EntityTypeBuilder<Tag> builder)
    {
        builder.ToTable("Tag");
    }
}