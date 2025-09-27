using FluentValidation;
using TrafficProcessingApi.Analytics.Repositories.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts.Models.FineStatistic;

namespace TrafficProcessingApi.Analytics.Services.Validators;

public class FineStatisticCreateModelValidator : FineStatisticBaseModelValidator<FineStatisticCreateModel>
{
    public FineStatisticCreateModelValidator(IFineStatisticReadRepository fineStatisticReadRepository)
    {
        RuleFor(x => x.Date).MustAsync(async (x, cancellationToken) =>
        {
            var entity = await fineStatisticReadRepository.GetByDate(x, cancellationToken);
            return entity is null;
        })
        .WithMessage("Статистика на эту дату уже добавлена");
    }
}