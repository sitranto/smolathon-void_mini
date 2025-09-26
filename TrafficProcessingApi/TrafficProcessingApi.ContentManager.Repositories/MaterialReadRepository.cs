using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

public class MaterialReadRepository(IContentManagerReader reader) : IMaterialReadRepository, IContentManagerRepositoriesAnchor
{
    public async Task<Material?> GetMaterialById(Guid id, CancellationToken cancellationToken)
    {
        return await reader.Read<Material>()
            .Include(x => x.MaterialType)
            .Include(x => x.Tag)
            .SingleOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task<ICollection<Material>> GetAllMaterials(CancellationToken cancellationToken)
    {
        return await reader.Read<Material>()
            .Include(x => x.MaterialType)
            .Include(x => x.Tag)
            .ToListAsync(cancellationToken);
    }

    public async Task<ICollection<Tag>> GetTags(CancellationToken cancellationToken)
    {
        return await reader.Read<Tag>().ToListAsync(cancellationToken);
    }
}