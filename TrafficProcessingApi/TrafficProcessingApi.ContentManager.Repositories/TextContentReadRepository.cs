using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

/// <inheritdoc cref="ITextContentReadRepository" />
public class TextContentReadRepository(IContentManagerReader reader) : ITextContentReadRepository, IContentManagerRepositoriesAnchor
{
    Task<TextContent?> ITextContentReadRepository.GetTextContentByName(string name, CancellationToken cancellationToken) 
        => reader.Read<TextContent>()
            .SingleOrDefaultAsync(x => x.Id == name, cancellationToken);
}