using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Common.Context;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities.Configuration;

namespace TrafficProcessingApi.ContentManager.Context;

public class ContentManagerDbContext(DbContextOptions<ContentManagerDbContext> options)
    : DbContextBase<IContentManagerConfiguration>(options),
        IContentManagerReader,
        IContentManagerWriter,
        IContentManagerUnitOfWork;