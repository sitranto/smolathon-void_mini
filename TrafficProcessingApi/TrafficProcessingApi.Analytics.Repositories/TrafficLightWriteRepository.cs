using TrafficProcessingApi.Analytics.Context.Contracts;
using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts;
using TrafficProcessingApi.Common.Repositories;

namespace TrafficProcessingApi.Analytics.Repositories;

public class TrafficLightWriteRepository(IAnalyticsWriter writer)
    : BaseWriteRepository<TrafficLight, IAnalyticsWriter>(writer), ITrafficLightWriteRepository,
        IAnalyticsRepositoriesAnchor;