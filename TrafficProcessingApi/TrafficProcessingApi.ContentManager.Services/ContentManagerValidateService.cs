using FluentValidation.Results;
using TrafficProcessingApi.Common.Contracts;
using TrafficProcessingApi.Common.Core.Implementations;
using TrafficProcessingApi.ContentManager.Repositories.Contracts.Projects;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;
using TrafficProcessingApi.ContentManager.Services.Validators.Projects;

namespace TrafficProcessingApi.ContentManager.Services;

/// <summary>
/// Сервис валидации CMS
/// </summary>
public class ContentManagerValidateService : ValidateService,
    IContentManagerValidateService,
    IContentManagerServicesAnchor
{
    public ContentManagerValidateService(IProjectReadRepository projectReadRepository,
        IProjectStatusReadRepository projectStatusReadRepository)
    {
        Register<CreateProjectValidator>(projectReadRepository);
        Register<UpdateProjectValidator>(projectReadRepository);
        Register<CreateProjectStatusValidator>(projectStatusReadRepository);
        Register<UpdateProjectStatusValidator>(projectStatusReadRepository);
    }

     /// <inheritdoc cref="ValidateService.ErrorsHandle"/>
    protected override Task ErrorsHandle(IEnumerable<ValidationFailure> validationFailures)
    {
        var errors = validationFailures.Select(x => InvalidateItemModel.New(x.PropertyName, x.ErrorMessage));
        throw new ContentManagerValidationException(errors);
    }
}