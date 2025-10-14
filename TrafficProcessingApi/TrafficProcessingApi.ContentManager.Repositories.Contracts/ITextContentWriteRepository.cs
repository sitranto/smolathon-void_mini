using TrafficProcessingApi.Common.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

/// <summary>
/// Репозиторий на запись текстового контента
/// </summary>
public interface ITextContentWriteRepository : IDbWriter<TextContent>;