using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Common.Context;
using TrafficProcessingApi.ContentManager.Entities.Configuration;

namespace TrafficProcessingApi.ContentManager.Context;

public class ContentManagerContext(DbContextOptions<ContentManagerContext> options)
    : DbContextBase<IContentManagerConfiguration>(options);