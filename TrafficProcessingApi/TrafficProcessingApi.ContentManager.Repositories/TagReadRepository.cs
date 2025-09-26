using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

/// <summary>
/// Репозиторий для чтения тегов
/// </summary>
public class TagReadRepository(IContentManagerReader reader) : ITagReadRepository, IContentManagerRepositoriesAnchor
{
    public async Task<Tag?> GetById(Guid id, CancellationToken cancellationToken)
    {
        return await reader.Read<Tag>().SingleOrDefaultAsync(t => t.Id == id, cancellationToken);
    }

    public async Task<ICollection<Tag>> GetAll(CancellationToken cancellationToken)
    {
        return await reader.Read<Tag>().ToListAsync(cancellationToken);
    }
}