using TrafficProcessingApi.Common.Context.Contracts;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;

namespace TrafficProcessingApi.ContentManager.Services;

public class PictureService(IContentManagerUnitOfWork unitOfWork, IPictureReadRepository readRepository,
    IPictureWriteRepository writeRepository) : IPictureService, IContentManagerServicesAnchor
{
    public async Task<PictureFileModel> GetPictureStreamById(Guid id, CancellationToken cancellationToken)
    {
        var result = await readRepository.GetById(id, cancellationToken)
               ?? throw new ContentManagerNotFoundException();
        
        var filePath = Path.Combine(Directory.GetCurrentDirectory(), "Pictures", result.Name);

        if (!File.Exists(filePath))
        {
            throw new ContentManagerNotFoundException();
        }
        
        var fileStream =  new FileStream(filePath, FileMode.Open);
        
        return new PictureFileModel{ FileStream = fileStream, FileName = result.Name, MimeType = result.MimeType};
    }
    
    

    public async Task Load(AddPictureModel model, CancellationToken cancellationToken)
    {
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
        
        var directoryPath = Path.Combine(Directory.GetCurrentDirectory(), "Images");

        if (!Directory.Exists(directoryPath))
        {
            Directory.CreateDirectory(directoryPath);
        }

        var filePath = Path.Combine(directoryPath, model.Name);

        await using var stream = new FileStream(filePath, FileMode.Create);
        await model.FileStream.CopyToAsync(stream, cancellationToken);
        
        writeRepository.Add(picture);
        
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    public async Task<ICollection<Picture>> GetPicturAll(CancellationToken cancellationToken)
    {
        return await readRepository.GetAll(cancellationToken);
    }
}