using AutoMapper;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;
using IResourceService = TrafficProcessingApi.ContentManager.Services.Contracts.IResourceService;

namespace TrafficProcessingApi.ContentManager.Services;

/// <inheritdoc cref="IResourceService" />
public class ResourceService(IResourceReadRepository readRepository, IMapper mapper) : IResourceService, IContentManagerServicesAnchor
{
    public async Task<List<ResourceModel>> GetAll(CancellationToken cancellationToken)
    {
        var resources = await readRepository.GetAllResources(cancellationToken);
        
        return mapper.Map<List<ResourceModel>>(resources);
    }

    public async Task<ResourceModel?> GetByName(string name, CancellationToken cancellationToken)
    {
        var resource = await readRepository.GetResourceByFileName(name,  cancellationToken)
                       ?? throw new Exception(); // TODO: Сделать кастомные исключения
        
        return mapper.Map<ResourceModel>(resource);
    }
}