using FluentValidation;
using TrafficProcessingApi.Analytics.Repositories.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts.Models.FineStatistic;

namespace TrafficProcessingApi.Analytics.Services.Validators;

public class FineStatisticUpdateModelValidator : FineStatisticBaseModelValidator<FineStatisticUpdateModel>
{
    public FineStatisticUpdateModelValidator(IFineStatisticReadRepository fineStatisticReadRepository)
    {
        RuleFor(x => x.Date).MustAsync(async (model, date, cancellationToken) =>
            {
                var entity = await fineStatisticReadRepository.GetByDate(date, cancellationToken);
                return entity is null || entity.Id == model.Id;
            })
            .WithMessage("Статистика на эту дату уже добавлена");
    }
}