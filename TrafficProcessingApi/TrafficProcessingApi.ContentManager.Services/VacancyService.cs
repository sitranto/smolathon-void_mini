using AutoMapper;
using TrafficProcessingApi.Common.Core.Contracts;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Vacancies;

namespace TrafficProcessingApi.ContentManager.Services;

public class VacancyService(IContentManagerUnitOfWork unitOfWork, IVacancyReadRepository vacancyReadRepository,
    IVacancyWriteRepository vacancyWriteRepository, IMapper mapper, IIdentityProvider identityProvider,
    IEducationReadRepository educationReadRepository, IEmploymentTypeReadRepository employmentTypeReadRepository) : IVacancyService, IContentManagerServicesAnchor
{
    public async Task<VacancyModel> GetById(Guid id, CancellationToken cancellationToken)
    {
        var vacancy = await vacancyReadRepository.GetById(id, cancellationToken)
                      ?? throw new ContentManagerNotFoundException();
        
        return mapper.Map<Vacancy, VacancyModel>(vacancy);
    }

    public async Task<ICollection<VacancyModel>> GetAll(CancellationToken cancellationToken)
    {
        var vacancies = await vacancyReadRepository.GetAll(cancellationToken);
        return mapper.Map<ICollection<VacancyModel>>(vacancies);
    }

    public async Task Create(VacancyCreateModel vacancyCreate, CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeProjects();
        var vacancy = mapper.Map<VacancyCreateModel, Vacancy>(vacancyCreate);
        
        vacancyWriteRepository.Add(vacancy);
        
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    public async Task Update(VacancyUpdateModel vacancyUpdate, CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeProjects();
        var vacancy = await vacancyReadRepository.GetById(vacancyUpdate.Id, cancellationToken) 
                      ?? throw new ContentManagerNotFoundException();

        _ = await educationReadRepository.GetById(vacancy.EducationId, cancellationToken) 
            ?? throw new ContentManagerNotFoundException();
        
        _ = await employmentTypeReadRepository.GetById(vacancy.EmploymentTypeId, cancellationToken) 
            ?? throw new ContentManagerNotFoundException();
        
        vacancy.Name = vacancyUpdate.Name;
        vacancy.Description = vacancyUpdate.Description;
        vacancy.Experience = vacancyUpdate.Experience;
        vacancy.PlaceWork = vacancyUpdate.PlaceWork;
        vacancy.Requirements = vacancyUpdate.Requirements;
        vacancy.Responsibilities = vacancyUpdate.Responsibilities;
        vacancy.EmploymentTypeId = vacancyUpdate.EmploymentTypeId;
        vacancy.EducationId = vacancyUpdate.EducationId;
        vacancy.Salary = vacancyUpdate.Salary;
        vacancy.Id = vacancyUpdate.Id;
        
        vacancyWriteRepository.Update(vacancy);
        await unitOfWork.SaveChangesAsync(cancellationToken);

    }

    public async Task Delete(Guid id, CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeProjects();
        var vacancy = await vacancyReadRepository.GetById(id, cancellationToken) 
                      ?? throw new ContentManagerNotFoundException();
        
        vacancyWriteRepository.Delete(vacancy);
        
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }
    
    private void ThrowIfCannotChangeProjects()
    {
        if (identityProvider.Role != IdentityConstants.EditorRole && identityProvider.Role != IdentityConstants.AdminRole)
        {
            throw new ContentManagerAccessException();
        }
    }
}