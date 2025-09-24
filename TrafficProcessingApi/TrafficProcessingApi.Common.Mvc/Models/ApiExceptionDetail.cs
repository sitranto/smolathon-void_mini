namespace TrafficProcessingApi.Common.Mvc.Models;

/// <summary>
/// Информация об ошибке работы API. Используется для встраивания сообщения в ответ пользователю
/// </summary>
public class ApiExceptionDetail(string message)
{
    /// <summary>
    /// Сообщение об ошибке
    /// </summary>
    public string Message { get; } = message;
}