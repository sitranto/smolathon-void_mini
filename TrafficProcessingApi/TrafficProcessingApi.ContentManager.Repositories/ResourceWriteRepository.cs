using TrafficProcessingApi.Common.Repositories;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

public class ResourceWriteRepository(IContentManagerWriter writer) : BaseWriteRepository<Resource, IContentManagerWriter>(writer),
    IResourceWriteRepository,
    IContentManagerRepositoriesAnchor
{
    
}