using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

public class EducationReadRepository(IContentManagerReader reader) : IEducationReadRepository, IContentManagerRepositoriesAnchor
{
    public async Task<Education?> GetById(Guid id, CancellationToken cancellationToken)
    {
        return await reader.Read<Education>().SingleOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<ICollection<Education>> GetAll(CancellationToken cancellationToken)
    {
        return await reader.Read<Education>().ToListAsync(cancellationToken);
    }
}