using TrafficProcessingApi.Common.Repositories;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

/// <summary>
/// Репозиторий записи вакансий
/// </summary>
public class VacancyWriteRepository(IContentManagerWriter writer)
    : BaseWriteRepository<Vacancy, IContentManagerWriter>(writer),
        IVacancyWriteRepository,
        IContentManagerRepositoriesAnchor;