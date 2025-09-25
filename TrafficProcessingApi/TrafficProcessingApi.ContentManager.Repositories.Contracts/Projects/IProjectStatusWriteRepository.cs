using TrafficProcessingApi.Common.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;

public interface IProjectStatusWriteRepository : IDbWriter<ProjectStatus>;