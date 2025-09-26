using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

/// <summary>
/// Репозиторий для чтения типов материала
/// </summary>
public class MaterialTypeReadRepository(IContentManagerReader reader) : IMaterialTypeReadRepository, IContentManagerRepositoriesAnchor
{
    public async Task<MaterialType?> GetById(Guid id, CancellationToken cancellationToken)
    {
        return await reader.Read<MaterialType>().SingleOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<ICollection<MaterialType>> GetAll(CancellationToken cancellationToken)
    {
        return await reader.Read<MaterialType>().ToListAsync(cancellationToken);
    }
}