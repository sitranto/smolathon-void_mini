namespace TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;

/// <summary>
/// Ошибка менеджера контента
/// </summary>
public abstract class ContentManagerException : Exception
{
    protected ContentManagerException(string message) : base(message)
    {
    }
    
    protected ContentManagerException(){}
}