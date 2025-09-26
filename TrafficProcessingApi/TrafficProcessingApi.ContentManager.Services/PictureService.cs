using TrafficProcessingApi.Common.Core.Contracts;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Pictures;

namespace TrafficProcessingApi.ContentManager.Services;

public class PictureService(
    IContentManagerUnitOfWork unitOfWork,
    IPictureReadRepository readRepository,
    // ReSharper disable once ParameterOnlyUsedForPreconditionCheck.Local
    IIdentityProvider identityProvider,
    IPictureWriteRepository writeRepository) : IPictureService, IContentManagerServicesAnchor
{
    private readonly string CurrentDirectory =  Path.Combine(Directory.GetCurrentDirectory(), "Images");
    async Task<PictureFileModel> IPictureService.GetPictureStreamById(Guid id, CancellationToken cancellationToken)
    {
        var result = await readRepository.GetById(id, cancellationToken)
               ?? throw new ContentManagerNotFoundException();
        
        var filePath = Path.Combine(CurrentDirectory, result.Name);

        if (!File.Exists(filePath))
        {
            throw new ContentManagerNotFoundException();
        }
        
        var fileStream =  new FileStream(filePath, FileMode.Open);
        
        return new PictureFileModel{ FileStream = fileStream, FileName = result.Name, MimeType = result.MimeType};
    }


    async Task IPictureService.Load(AddPictureModel model, CancellationToken cancellationToken)
    {
        if (identityProvider.Role != IdentityConstants.EditorRole && identityProvider.Role != IdentityConstants.AdminRole)
        {
            throw new ContentManagerAccessException();
        }
        
        var result = await readRepository.GetByName(model.Name, cancellationToken);
        if (result is not null)
        {
            throw new ContentManagerEntityIsExistsException();
        }
        
        if (model.FileStream.Length == 0)
        {
            throw new ContentManagerFileIsEmptyOrNotProcessingException();
        }

        var picture = new Picture
        {
            Name = model.Name,
            MimeType = model.MimeType
        };
        

        if (!Directory.Exists(CurrentDirectory))
        {
            Directory.CreateDirectory(CurrentDirectory);
        }

        var filePath = Path.Combine(CurrentDirectory, model.Name);

        await using var stream = new FileStream(filePath, FileMode.Create);
        await model.FileStream.CopyToAsync(stream, cancellationToken);
        
        writeRepository.Add(picture);
        
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    async Task<ICollection<Picture>> IPictureService.GetPicturAll(CancellationToken cancellationToken)
    {
        return await readRepository.GetAll(cancellationToken);
    }

    public async Task Delete(Guid id, CancellationToken cancellationToken)
    {
        var result = await readRepository.GetById(id, cancellationToken)
                     ?? throw new ContentManagerNotFoundException();
        
        var filePath = Path.Combine(CurrentDirectory, result.Name);
        if (!File.Exists(filePath))
        {
            throw new ContentManagerNotFoundException();
        }
        
        writeRepository.Delete(result);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
        File.Delete(filePath);
    }
}