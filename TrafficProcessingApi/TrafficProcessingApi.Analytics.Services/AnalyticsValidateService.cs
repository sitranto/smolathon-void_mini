using FluentValidation.Results;
using TrafficProcessingApi.Analytics.Repositories.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts.Exceptions;
using TrafficProcessingApi.Analytics.Services.Validators;
using TrafficProcessingApi.Common.Contracts;
using TrafficProcessingApi.Common.Core.Implementations;

namespace TrafficProcessingApi.Analytics.Services;

public class AnalyticsValidateService : ValidateService,
    IAnalyticsValidateService,
    IAnalyticsServicesAnchor
{
    public AnalyticsValidateService(IFineStatisticReadRepository fineStatisticReadRepository)
    {
        Register<FineStatisticCreateModelValidator>(fineStatisticReadRepository);
        Register<FineStatisticUpdateModelValidator>(fineStatisticReadRepository);
    }
    
protected override Task ErrorsHandle(IEnumerable<ValidationFailure> validationFailures)
    {
        var errors = validationFailures.Select(x => InvalidateItemModel.New(x.PropertyName, x.ErrorMessage));
        throw new AnalyticsValidationException(errors);
    }
}