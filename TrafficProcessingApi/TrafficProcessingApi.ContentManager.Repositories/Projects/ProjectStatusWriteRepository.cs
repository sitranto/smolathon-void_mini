using TrafficProcessingApi.Common.Repositories;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;

namespace TrafficProcessingApi.ContentManager.Repositories.Projects;

/// <inheritdoc cref="IProjectStatusWriteRepository" />
public class ProjectStatusWriteRepository(IContentManagerWriter writer)
    : BaseWriteRepository<ProjectStatus, IContentManagerWriter>(writer),
        IProjectStatusWriteRepository,
        IContentManagerRepositoriesAnchor;