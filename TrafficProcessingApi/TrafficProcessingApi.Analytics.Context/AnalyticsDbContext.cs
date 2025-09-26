using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Common.Context;
using TrafficProcessingApi.Context.Contracts;
using TrafficProcessingApi.Entities.Configuration;

namespace TrafficProcessingApi.Analytics.Context;

public class AnalyticsDbContext(DbContextOptions<AnalyticsDbContext> options) 
    : DbContextBase<IAnalyticsEntityConfiguration>(options),
    IAnalyticsReader,
    IAnalyticsUnitOfWork,
    IAnalyticsWriter;