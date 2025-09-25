using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

/// <summary>
/// Репозиторий на чтение изображения
/// </summary>
public interface IPictureReadRepository
{
    /// <summary>
    /// Получить все изображения
    /// </summary>
    public Task<List<Picture>> GetAll(CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить изображения по идентификатору
    /// </summary>
    public Task<Picture?> GetById(Guid pictureId, CancellationToken cancellationToken);
    
}