using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.Auth.Entities.Configurations;

/// <summary>
/// Конфигурация БД-сущности роли
/// </summary>
public class RoleConfiguration : IAuthEntityConfiguration, IEntityTypeConfiguration<Role>
{
    public void Configure(EntityTypeBuilder<Role> builder)
    {
        builder.ToTable("Role");
    }
}