using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;
using IResourceService = TrafficProcessingApi.ContentManager.Services.Contracts.IResourceService;

namespace TrafficProcessingApi.ContentManager.Services;

public class ResourceService(IResourceReadRepository readRepository) : IResourceService
{
    public async Task<Resource?> GetById(Guid id, CancellationToken cancellationToken)
    {
        var resource = await readRepository.GetResourceById(id,  cancellationToken)
                       ?? throw new Exception(); // TODO: Сделать кастомные исключения
        return resource;
    }

    public async Task<Resource?> GetByName(string name, CancellationToken cancellationToken)
    {
        var resource = await readRepository.GetResourceByFileName(name,  cancellationToken)
                       ?? throw new Exception(); // TODO: Сделать кастомные исключения
        return resource;
    }
}