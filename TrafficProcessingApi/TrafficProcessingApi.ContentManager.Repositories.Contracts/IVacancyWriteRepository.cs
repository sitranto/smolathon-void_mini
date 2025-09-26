using TrafficProcessingApi.Common.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

public interface IVacancyWriteRepository : IDbWriter<Vacancy>;