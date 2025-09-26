using TrafficProcessingApi.ContentManager.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.ResourceModels;

namespace TrafficProcessingApi.ContentManager.Services.Contracts;

/// <summary>
/// Интерфейс сервиса ресурсов
/// </summary>
public interface IResourceService
{
    /// <summary>
    /// Получить данные ресурса по идентификатору
    /// </summary>
    public Task<ICollection<ResourceModel>> GetAll(ResourceFilter filter, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить данные ресурса по имени
    /// </summary>
    public Task<ResourceModel?> GetByName(string name, CancellationToken cancellationToken);
    
    /// <summary>
    /// Загрузить файл
    /// </summary>
    public Task Load(AddResourceModel model, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить поток по имени файла
    /// </summary>
    public Task<ResourceFileModel> GetStreamByFileName(string name, CancellationToken cancellationToken);
    
    /// <summary>
    /// Удалить ресурс по идентификатору
    /// </summary>
    public Task DeleteById(Guid id, CancellationToken cancellationToken);
    
}