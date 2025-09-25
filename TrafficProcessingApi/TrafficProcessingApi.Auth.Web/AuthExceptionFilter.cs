using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using TrafficProcessingApi.Auth.Services.Contracts.Exceptions;
using TrafficProcessingApi.Common.Mvc;
using TrafficProcessingApi.Common.Mvc.Models;

namespace TrafficProcessingApi.Auth.Web;

/// <summary>
/// Фильтр для обработки ошибок сервиса аутентификации
/// </summary>
public class AuthExceptionFilter : BaseExceptionFilter
{
    /// <inheritdoc />
    public override void OnException(ExceptionContext context)
    {
        if (context.Exception is not AuthException exception)
        {
            return;
        }

        switch (exception)
        {
            case AuthAccessException ex:
                SetDataToContext(new BadRequestObjectResult(new ApiExceptionDetail(ex.Message))
                {
                    StatusCode = StatusCodes.Status403Forbidden
                }, context);
                break;
            default:
                SetDataToContext(new BadRequestObjectResult(new ApiExceptionDetail(exception.Message)), context);
                break;
        }
    }
}