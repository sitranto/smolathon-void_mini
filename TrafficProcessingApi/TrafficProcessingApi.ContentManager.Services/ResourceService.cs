using AutoMapper;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Resources;
using IResourceService = TrafficProcessingApi.ContentManager.Services.Contracts.IResourceService;

namespace TrafficProcessingApi.ContentManager.Services;

/// <inheritdoc cref="IResourceService" />
public class ResourceService(IResourceReadRepository readRepository, IResourceWriteRepository writeRepository,
    IMapper mapper, IContentManagerUnitOfWork contentManagerUnitOfWork) : IResourceService, IContentManagerServicesAnchor
{
    public async Task<List<ResourceModel>> GetAll(ResourceFilter filter ,CancellationToken cancellationToken)
    {
        var resources = await readRepository.GetAllResources(filter, cancellationToken);
        
        return mapper.Map<List<ResourceModel>>(resources);
    }

    public async Task<ResourceModel?> GetByName(string name, CancellationToken cancellationToken)
    {
        var resource = await readRepository.GetResourceByFileName(name,  cancellationToken)
                       ?? throw new ContentManagerNotFoundException();
        
        return mapper.Map<ResourceModel>(resource);
    }

    public async Task Load(AddResourceModel model, CancellationToken cancellationToken)
    {
        var resource = await readRepository.GetResourceByFileName(model.FileName, cancellationToken);
        if (resource is not null)
        {
            throw new ContentManagerEntityIsExistsException();
        }

        if (model.FileStream.Length == 0)
        {
            throw new ContentManagerFileIsEmptyOrNotProcessingException();
        }

        var resourceEntity = new Resource
        {
            Name = model.FileName,
            Description = model.Description,
            BytesCount = (int)model.FileStream.Length,
            MimeType = model.MimeType,
            CreatedDate = DateTime.UtcNow,
        };

        var directoryPath = Path.Combine(Directory.GetCurrentDirectory(), "Resources");

        if (!Directory.Exists(directoryPath))
        {
            Directory.CreateDirectory(directoryPath);
        }

        var filePath = Path.Combine(directoryPath, model.FileName);

        await using var stream = new FileStream(filePath, FileMode.Create);
        await model.FileStream.CopyToAsync(stream, cancellationToken);
        
        writeRepository.Add(resourceEntity);
        
        await contentManagerUnitOfWork.SaveChangesAsync(cancellationToken);
    }

    public async Task<ResourceFileModel> GetStreamByFileName(string name, CancellationToken cancellationToken)
    {
        var resource = await readRepository.GetResourceByFileName(name,  cancellationToken)
                       ?? throw new ContentManagerNotFoundException();
        
        var filePath = Path.Combine(Directory.GetCurrentDirectory(), "Resources", name);

        if (!File.Exists(filePath))
        {
            throw new ContentManagerNotFoundException();
        }
        
        var stream = new FileStream(filePath, FileMode.Open);

        var model = new ResourceFileModel
        {
            FileName = resource.Name,
            MimeType = resource.MimeType,
            FileStream = stream,
        };
        return model;
    }
}