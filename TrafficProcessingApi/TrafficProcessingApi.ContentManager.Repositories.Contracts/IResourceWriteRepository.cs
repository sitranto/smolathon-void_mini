using TrafficProcessingApi.Common.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

/// <summary>
/// Репозиторий записи данных ресурсов
/// </summary>
public interface IResourceWriteRepository : IDbWriter<Resource>
{
    
}