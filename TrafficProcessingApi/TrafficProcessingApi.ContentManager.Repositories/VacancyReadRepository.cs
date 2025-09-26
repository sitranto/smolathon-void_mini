using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

/// <summary>
/// Репозиторий чтения вакансий
/// </summary>
public class VacancyReadRepository(IContentManagerReader reader) : IVacancyReadRepository, IContentManagerRepositoriesAnchor
{
    public async Task<Vacancy?> GetById(Guid vacancyId, CancellationToken cancellationToken)
    {
        return await reader.Read<Vacancy>()
            .Include(x => x.Education)
            .Include(x => x.EmploymentType)
            .SingleOrDefaultAsync(x => x.Id == vacancyId, cancellationToken);
    }

    public async Task<ICollection<Vacancy>> GetAll(CancellationToken cancellationToken)
    { 
        return await reader.Read<Vacancy>()
            .Include(x => x.Education)
            .Include(x => x.EmploymentType)
            .ToListAsync(cancellationToken);
    }
}