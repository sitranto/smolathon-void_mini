using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Common.Repositories.Contracts;

namespace TrafficProcessingApi.Analytics.Repositories.Contracts;

public interface IFineStatisticWriteRepository :IDbWriter<FineStatistic>;