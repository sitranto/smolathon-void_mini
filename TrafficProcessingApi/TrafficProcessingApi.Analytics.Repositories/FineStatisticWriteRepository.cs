using TrafficProcessingApi.Analytics.Context.Contracts;
using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts;
using TrafficProcessingApi.Common.Repositories;

namespace TrafficProcessingApi.Analytics.Repositories;

public class FineStatisticWriteRepository(IAnalyticsWriter writer)
    : BaseWriteRepository<FineStatistic, IAnalyticsWriter>(writer), IFineStatisticWriteRepository,
        IAnalyticsRepositoriesAnchor;