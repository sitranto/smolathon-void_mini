using TrafficProcessingApi.Common.Repositories;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

public class PictureWriteRepository(IContentManagerWriter writer) : BaseWriteRepository<Picture, IContentManagerWriter>(writer),
    IPictureWriteRepository, IContentManagerRepositoriesAnchor;