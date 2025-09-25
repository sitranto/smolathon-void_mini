using TrafficProcessingApi.Common.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

/// <summary>
/// Репозиторий записи изображений
/// </summary>
public interface IPictureWriteRepository : IDbWriter<Picture>;