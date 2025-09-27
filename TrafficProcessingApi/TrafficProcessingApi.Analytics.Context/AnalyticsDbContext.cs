using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Analytics.Context.Contracts;
using TrafficProcessingApi.Analytics.Entities.Configuration;
using TrafficProcessingApi.Common.Context;

namespace TrafficProcessingApi.Analytics.Context;

public class AnalyticsDbContext(DbContextOptions<AnalyticsDbContext> options) 
    : DbContextBase<IAnalyticsEntityConfiguration>(options),
    IAnalyticsReader,
    IAnalyticsUnitOfWork,
    IAnalyticsWriter;