using FluentValidation;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;

namespace TrafficProcessingApi.ContentManager.Services.Validators.Projects;

public class UpdateProjectStatusValidator : AbstractValidator<ProjectStatusUpdateModel>
{
    public UpdateProjectStatusValidator(IProjectStatusReadRepository projectStatusReadRepository)
    {
        RuleFor(x => x.Name)
            .MustAsync(async (model, name, cancellationToken) =>
            {
                var status = await projectStatusReadRepository.GetByName(name, cancellationToken);
                return status is null || status.Id == model.Id;
            })
            .WithMessage("Такой статус уже существует");
    }
}