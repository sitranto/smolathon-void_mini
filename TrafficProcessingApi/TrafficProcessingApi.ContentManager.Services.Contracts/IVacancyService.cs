using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Vacancies;

namespace TrafficProcessingApi.ContentManager.Services.Contracts;

/// <summary>
/// Интерфейс сервиса вакансий
/// </summary>
public interface IVacancyService
{
    /// <summary>
    /// Поличить вакансию по идентификатору
    /// </summary>
    public Task<VacancyModel> GetById(Guid id, CancellationToken cancellationToken);
    
    public Task<ICollection<VacancyModel>> GetAll(CancellationToken cancellationToken);
    
    public Task Create(VacancyCreateModel vacancyCreate, CancellationToken cancellationToken);
    
    public Task Update(VacancyUpdateModel vacancyUpdate, CancellationToken cancellationToken);
    
    public Task Delete(Guid id, CancellationToken cancellationToken);
    
    public Task<ICollection<Education>> GetEducationAll(CancellationToken cancellationToken);
    
    public Task<ICollection<EmploymentType>> GetEmploymentTypeAll(CancellationToken cancellationToken);
}