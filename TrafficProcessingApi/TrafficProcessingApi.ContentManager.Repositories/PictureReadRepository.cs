using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Common.Context.Contracts;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

public class PictureReadRepository(IContentManagerReader reader) : IPictureReadRepository, IContentManagerRepositoriesAnchor
{
    public async Task<List<Picture>> GetAll(CancellationToken cancellationToken)
    {
        return await reader.Read<Picture>().ToListAsync(cancellationToken);
    }

    public async Task<Picture?> GetById(Guid pictureId, CancellationToken cancellationToken)
    {
        return await reader.Read<Picture>().SingleOrDefaultAsync(x => x.Id == pictureId, cancellationToken);
    }

    public async Task<Picture?> GetByName(string pictureName, CancellationToken cancellationToken)
    {
        return await reader.Read<Picture>().SingleOrDefaultAsync(x => x.Name == pictureName, cancellationToken);
    }
}