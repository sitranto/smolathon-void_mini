using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Pictures;

namespace TrafficProcessingApi.ContentManager.Services.Contracts;

/// <summary>
/// Сервис для работы с изображениями
/// </summary>
public interface IPictureService
{
    /// <summary>
    /// Получить изображение по идентификатору
    /// </summary>
    public Task<PictureFileModel> GetPictureStreamById(Guid id, CancellationToken cancellationToken);
    
    /// <summary>
    /// Загрузить изображение 
    /// </summary>
    public Task Load(AddPictureModel model, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все модели изображений
    /// </summary>
    public Task<ICollection<Picture>> GetPicturAll(CancellationToken cancellationToken);
    
    /// <summary>
    /// Удалить изображение по идентификатору
    /// </summary>
    public Task Delete(Guid id, CancellationToken cancellationToken);
}