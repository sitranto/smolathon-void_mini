using TrafficProcessingApi.Common.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;

/// <summary>
/// Репозиторий на запись проектов
/// </summary>
public interface IProjectWriteRepository : IDbWriter<Project>;