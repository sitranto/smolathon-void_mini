using AutoMapper;
using TrafficProcessingApi.Common.Core.Contracts;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Materials;

namespace TrafficProcessingApi.ContentManager.Services;

public class MaterialService(IContentManagerUnitOfWork unitOfWork, IMaterialReadRepository materialReadRepository,
    IPictureReadRepository pictureReadRepository, IMaterialWriteRepository materialWriteRepository,
    IMapper mapper, IIdentityProvider identityProvider, ITagReadRepository tagReadRepository,
    IMaterialTypeReadRepository materialTypeReadRepository) : IMaterialService, IContentManagerServicesAnchor
{
    public async Task<MaterialModel> GetById(Guid id, CancellationToken cancellationToken)
    {
        var material = await materialReadRepository.GetMaterialById(id, cancellationToken)
               ?? throw new ContentManagerNotFoundException();
        return mapper.Map<MaterialModel>(material);
    }

    public async Task<ICollection<Tag>> GetTags(CancellationToken cancellationToken)
    {
        return await tagReadRepository.GetAll(cancellationToken);
    }

    public async Task<ICollection<MaterialType>> GetAllMaterialTypes(CancellationToken cancellationToken)
    {
        return await materialTypeReadRepository.GetAll(cancellationToken);
    }
    
    public async Task<ICollection<MaterialModel>> GetAll(string materialTypeName, CancellationToken cancellationToken)
    {
        var materials = await materialReadRepository.GetAllMaterials(cancellationToken); 
        return mapper.Map<ICollection<MaterialModel>>(materials.Where(m => m.MaterialType.Name == materialTypeName).OrderByDescending(x => x.CreatedDate));
    }

    public async Task Create(AddMaterialModel material, CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeProjects();

        _ = await pictureReadRepository.GetById(material.PictureId, cancellationToken) 
            ?? throw new ContentManagerNotFoundException();
        
        _ = await tagReadRepository.GetById(material.TagId, cancellationToken) 
            ?? throw new ContentManagerNotFoundException();
        
        _ = await materialTypeReadRepository.GetById(material.MaterialTypeId, cancellationToken)
            ?? throw new ContentManagerNotFoundException();
        
        var materialEntity = mapper.Map<Material>(material);
        
        materialWriteRepository.Add(materialEntity);

        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    public async Task Delete(Guid id, CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeProjects();
        var material = await materialReadRepository.GetMaterialById(id, cancellationToken)
                       ?? throw new ContentManagerNotFoundException();
        
        materialWriteRepository.Delete(material);
        await unitOfWork.SaveChangesAsync(cancellationToken);
        
    }

    public async Task Update(UpdateMaterialModel updateMaterialModel, CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeProjects();
        var materialEntity = await materialReadRepository.GetMaterialById(updateMaterialModel.Id, cancellationToken)
                       ?? throw new ContentManagerNotFoundException();
        
        _ = await pictureReadRepository.GetById(updateMaterialModel.PictureId, cancellationToken)
                        ?? throw new ContentManagerNotFoundException();
        
        _ = await tagReadRepository.GetById(updateMaterialModel.TagId, cancellationToken) 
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
    
    private void ThrowIfCannotChangeProjects()
    {
        if (identityProvider.Role != IdentityConstants.EditorRole && identityProvider.Role != IdentityConstants.AdminRole)
        {
            throw new ContentManagerAccessException();
        }
    }
    
}