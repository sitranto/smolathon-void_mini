using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using TrafficProcessingApi.Common.Mvc;
using TrafficProcessingApi.Common.Mvc.Models;
using TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;

namespace TrafficProcessingApi.ContentManager.Web;

/// <inheritdoc />
public class ContentManagerExceptionFilter : BaseExceptionFilter
{
    /// <inheritdoc />
    public override void OnException(ExceptionContext context)
    {
        if (context.Exception is not ContentManagerException exception)
        {
            return;
        }

        switch (exception)
        {
            case ContentManagerNotFoundException ex:
                SetDataToContext(new NotFoundObjectResult(new ApiExceptionDetail(ex.Message)), context);
                break;
            case ContentManagerEntityIsExistsException ex:
                SetDataToContext(new BadRequestObjectResult(new ApiExceptionDetail(ex.Message))
                {
                    StatusCode = StatusCodes.Status406NotAcceptable
                }, context);
                break;
            case ContentManagerFileIsEmptyOrNotProcessingException ex:
                SetDataToContext(new BadRequestObjectResult(new ApiExceptionDetail(ex.Message))
                {
                    StatusCode = StatusCodes.Status406NotAcceptable
                }, context);
                break;
            case ContentManagerAccessException ex:
                SetDataToContext(new BadRequestObjectResult(new ApiExceptionDetail(ex.Message))
                {
                    StatusCode = StatusCodes.Status403Forbidden
                }, context);
                break;
            case ContentManagerValidationException ex:
                SetDataToContext(
                    new BadRequestObjectResult(new ApiValidationExceptionDetail { Errors = ex.Errors, })
                    {
                        StatusCode = StatusCodes.Status422UnprocessableEntity
                    },
                    context);
                break;
            default:
                SetDataToContext(new BadRequestObjectResult(new ApiExceptionDetail(exception.Message)), context);
                break;
        }
    }
}