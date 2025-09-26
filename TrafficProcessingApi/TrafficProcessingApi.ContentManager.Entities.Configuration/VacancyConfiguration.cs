using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace TrafficProcessingApi.ContentManager.Entities.Configuration;

public class VacancyConfiguration : IEntityTypeConfiguration<Vacancy>, IContentManagerConfiguration
{
    public void Configure(EntityTypeBuilder<Vacancy> builder)
    {
        builder.ToTable("Vacancy");

        builder.HasOne(x => x.EmploymentType)
            .WithMany()
            .HasForeignKey(x => x.EmploymentTypeId);
        
        builder.HasOne(x => x.Education)
            .WithMany()
            .HasForeignKey(x => x.EducationId);
    }
}