using FluentValidation;
using TrafficProcessingApi.Analytics.Services.Contracts.Models.FineStatistic;

namespace TrafficProcessingApi.Analytics.Services.Validators;

public class FineStatisticBaseModelValidator<T> : AbstractValidator<T> where T : FineStatisticCreateModel
{
    public FineStatisticBaseModelValidator()
    {
        RuleFor(x => x.CollectedAmount)
            .GreaterThanOrEqualTo(0)
            .WithMessage("Собранное количество денег со штрафов не может быть отрицательным");
        
        RuleFor(x => x.TotalAmount)
            .GreaterThanOrEqualTo(0)
            .WithMessage("Целевое количество денег со штрафов не может быть отрицательным");
        
        RuleFor(x => x.ResolutionCount)
            .GreaterThanOrEqualTo(0)
            .WithMessage("Количество приговоров не может быть отрицательным");
        
        RuleFor(x => x.ViolationsCount)
            .GreaterThanOrEqualTo(0)
            .WithMessage("Количество нарушений не может быть отрицательным");
    }
}