using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using TrafficProcessingApi.Analytics.Services.Contracts.Exceptions;
using TrafficProcessingApi.Common.Mvc;
using TrafficProcessingApi.Common.Mvc.Models;

namespace TrafficProcessingApi.Analytics.Web;

public class AnalyticsExceptionFilter : BaseExceptionFilter
{
    /// <inheritdoc />
    public override void OnException(ExceptionContext context)
    {
        if (context.Exception is not AnalitycsException exception)
        {
            return;
        }

        switch (exception)
        {
            case AnalitycsNotFoundException ex:
                SetDataToContext(new NotFoundObjectResult(new ApiExceptionDetail(ex.Message)), context);
                break;
            case AnalyticsValidationException ex:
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