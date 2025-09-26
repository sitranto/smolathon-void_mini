using FluentValidation;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;

namespace TrafficProcessingApi.ContentManager.Services.Validators.Projects;

public class UpdateProjectValidator : BaseProjectValidator<ProjectUpdateModel>
{
    public UpdateProjectValidator(IProjectReadRepository projectReadRepository)
    {
        RuleFor(x => x.Name)
            .MustAsync(async (model, name, cancellationToken) =>
            {
                var project = await projectReadRepository.GetProjectByName(name, cancellationToken);
                return project is null || project.Id == model.Id;
            })
            .WithMessage("Имя проекта уже занято");
    }
}