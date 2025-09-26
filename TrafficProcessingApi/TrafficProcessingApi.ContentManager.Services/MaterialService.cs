using AutoMapper;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Materials;

namespace TrafficProcessingApi.ContentManager.Services;

public class MaterialService(IContentManagerUnitOfWork unitOfWork, IMaterialReadRepository materialReadRepository,
    IPictureReadRepository pictureReadRepository, IMaterialWriteRepository materialWriteRepository,
    IMapper mapper) : IMaterialService, IContentManagerServicesAnchor
{
    public async Task<MaterialModel> GetById(Guid id, CancellationToken cancellationToken)
    {
        var material = await materialReadRepository.GetMaterialById(id, cancellationToken)
               ?? throw new ContentManagerNotFoundException();
        return mapper.Map<MaterialModel>(material);
    }

    public async Task<ICollection<Tag>> GetTags(CancellationToken cancellationToken)
    {
        return await materialReadRepository.GetTags(cancellationToken);
    }

    public async Task<ICollection<MaterialModel>> GetAll(string materialTypeName, CancellationToken cancellationToken)
    {
        var materials = await materialReadRepository.GetAllMaterials(cancellationToken); 
        return mapper.Map<ICollection<MaterialModel>>(materials.Where(m => m.MaterialType.Name == materialTypeName));
    }

    public async Task Create(AddMaterialModel material, CancellationToken cancellationToken)
    {
        var materialEntity = mapper.Map<Material>(material);
        
        materialWriteRepository.Add(materialEntity);

        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    public async Task Delete(Guid id, CancellationToken cancellationToken)
    {
        var material = await materialReadRepository.GetMaterialById(id, cancellationToken)
                       ?? throw new ContentManagerNotFoundException();
        
        materialWriteRepository.Delete(material);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
    }

    public async Task Update(UpdateMaterialModel updateMaterialModel, CancellationToken cancellationToken)
    {
        var materialEntity = await materialReadRepository.GetMaterialById(updateMaterialModel.Id, cancellationToken)
                       ?? throw new ContentManagerNotFoundException();
        
        _ = await pictureReadRepository.GetById(updateMaterialModel.PictureId, cancellationToken)
                        ?? throw new ContentManagerNotFoundException();

        materialEntity.Title = updateMaterialModel.Title;
        materialEntity.Content = updateMaterialModel.Content;
        materialEntity.Preview = updateMaterialModel.Preview;
        materialEntity.MaterialTypeId = updateMaterialModel.MaterialTypeId;
        materialEntity.PictureId = updateMaterialModel.PictureId;
        materialEntity.IsActive = updateMaterialModel.IsActive;
        materialEntity.TagId = updateMaterialModel.TagId;
        
        materialWriteRepository.Update(materialEntity);
        
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }
}