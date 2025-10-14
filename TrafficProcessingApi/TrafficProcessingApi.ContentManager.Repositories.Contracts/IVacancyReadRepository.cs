using TrafficProcessingApi.ContentManager.Entities;

namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

/// <summary>
/// Интерфейс репозитория чтения вакансий
/// </summary>
public interface IVacancyReadRepository
{
    /// <summary>
    /// Получить вакансию по идентификатору
    /// </summary>
    public Task<Vacancy?> GetById(Guid vacancyId, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все вакансии
    /// </summary>
    public Task<ICollection<Vacancy>> GetAll(CancellationToken cancellationToken);
}