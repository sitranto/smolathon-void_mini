using FluentValidation;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;

namespace TrafficProcessingApi.ContentManager.Services.Validators.Projects;

/// <summary>
/// Валидатор модели проекта
/// </summary>
public abstract class BaseProjectValidator<T> : AbstractValidator<T>
    where T : ProjectCreateModel
{
    public BaseProjectValidator()
    {
        RuleFor(x => x.EndDate)
            .GreaterThanOrEqualTo(x => x.StartDate)
            .WithMessage("Дата окончания не может быть раньше даты начала");

        RuleFor(x => x.Progress)
            .InclusiveBetween(0, 100)
            .WithMessage("Процент должен быть в пределах от 0 до 100");

    }
}