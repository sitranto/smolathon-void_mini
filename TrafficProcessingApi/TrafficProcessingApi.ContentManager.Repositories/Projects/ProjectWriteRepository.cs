using TrafficProcessingApi.Common.Repositories;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;

namespace TrafficProcessingApi.ContentManager.Repositories.Projects;

/// <inheritdoc cref="IProjectWriteRepository" />
public class ProjectWriteRepository(IContentManagerWriter writer)
    : BaseWriteRepository<Project, IContentManagerWriter>(writer),
        IProjectWriteRepository,
        IContentManagerRepositoriesAnchor;