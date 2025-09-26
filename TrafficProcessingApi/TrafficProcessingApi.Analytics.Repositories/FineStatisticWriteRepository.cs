using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts;
using TrafficProcessingApi.Common.Repositories;
using TrafficProcessingApi.Context.Contracts;

namespace TrafficProcessingApi.Analytics.Repositories;

public class FineStatisticWriteRepository(IAnalyticsWriter writer)
    : BaseWriteRepository<FineStatistic, IAnalyticsWriter>(writer), IFineStatisticWriteRepository,
        IAnalyticsRepositoriesAnchor;