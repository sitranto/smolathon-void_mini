using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.Auth.Entities.Configurations;

/// <summary>
/// Конфигурация сущности пользователя
/// </summary>
public class UserConfiguration : IEntityTypeConfiguration<User>, IAuthEntityConfiguration
{
    public void Configure(EntityTypeBuilder<User> builder)
    {
        builder.ToTable("User");
        
        builder.HasKey(x => x.Id);

        builder
            .HasOne(u => u.Role)
            .WithMany()
            .HasForeignKey(u => u.RoleId);
    }
}