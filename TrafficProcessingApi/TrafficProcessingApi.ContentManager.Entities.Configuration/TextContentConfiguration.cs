using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

public class TextContentConfiguration : IContentManagerConfiguration, IEntityTypeConfiguration<TextContent>
{
    public void Configure(EntityTypeBuilder<TextContent> builder)
    {
        builder.ToTable(nameof(TextContent));
    }
}