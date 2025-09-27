using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

public class EmploymentTypeReadRepository(IContentManagerReader reader) :  IEmploymentTypeReadRepository, IContentManagerRepositoriesAnchor
{
    public async Task<EmploymentType?> GetById(Guid id, CancellationToken cancellationToken)
    {
        return await reader.Read<EmploymentType>().SingleOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<ICollection<EmploymentType>> GetAll(CancellationToken cancellationToken)
    {
        return await reader.Read<EmploymentType>().ToListAsync(cancellationToken);
    }
}