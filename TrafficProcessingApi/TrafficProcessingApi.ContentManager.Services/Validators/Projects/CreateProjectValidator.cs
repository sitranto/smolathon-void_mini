using FluentValidation;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;

namespace TrafficProcessingApi.ContentManager.Services.Validators.Projects;

public class CreateProjectValidator : BaseProjectValidator<ProjectCreateModel>
{
    public CreateProjectValidator(IProjectReadRepository projectReadRepository)
    {
        RuleFor(x => x.Name)
            .MustAsync(async (x, cancellationToken) =>
            {
                var project = await projectReadRepository.GetProjectByName(x, cancellationToken);
                return project is null;
            })
            .WithMessage("Имя проекта уже занято");
    }
}