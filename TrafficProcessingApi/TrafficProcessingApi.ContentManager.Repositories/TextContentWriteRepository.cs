using TrafficProcessingApi.Common.Repositories;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

public class TextContentWriteRepository(IContentManagerWriter writer)
    : BaseWriteRepository<TextContent, IContentManagerWriter>(writer),
        ITextContentWriteRepository,
        IContentManagerRepositoriesAnchor;