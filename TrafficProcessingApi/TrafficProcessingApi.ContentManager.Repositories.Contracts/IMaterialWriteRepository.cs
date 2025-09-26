using TrafficProcessingApi.Common.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

/// <summary>
/// Интерфейс репозитория для записи материалов
/// </summary>
public interface IMaterialWriteRepository : IDbWriter<Material>;