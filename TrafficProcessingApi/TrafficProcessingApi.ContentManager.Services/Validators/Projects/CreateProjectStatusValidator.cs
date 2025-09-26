using FluentValidation;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;

namespace TrafficProcessingApi.ContentManager.Services.Validators.Projects;

public class CreateProjectStatusValidator : AbstractValidator<ProjectStatusCreateModel>
{
    public CreateProjectStatusValidator(IProjectStatusReadRepository projectStatusReadRepository)
    {
        RuleFor(x => x.Name)
            .MustAsync(async (x, cancellationToken) =>
            {
                var status = await projectStatusReadRepository.GetByName(x, cancellationToken);
                return status is null;
            })
            .WithMessage("Такой статус уже существует");
    }
}