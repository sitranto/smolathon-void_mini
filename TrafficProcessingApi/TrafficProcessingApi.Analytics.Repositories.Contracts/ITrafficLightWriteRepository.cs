using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Common.Repositories.Contracts;

namespace TrafficProcessingApi.Analytics.Repositories.Contracts;

public interface ITrafficLightWriteRepository : IDbWriter<TrafficLight>;