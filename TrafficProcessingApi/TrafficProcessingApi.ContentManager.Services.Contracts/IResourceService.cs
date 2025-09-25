using TrafficProcessingApi.ContentManager.Services.Contracts.Models;

namespace TrafficProcessingApi.ContentManager.Services.Contracts;

/// <summary>
/// Интерфейс сервиса ресурсов
/// </summary>
public interface IResourceService
{
    /// <summary>
    /// Получить данные ресурса по идентификатору
    /// </summary>
    public Task<List<ResourceModel>> GetAll(CancellationToken cancellationToken);
    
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
    
}