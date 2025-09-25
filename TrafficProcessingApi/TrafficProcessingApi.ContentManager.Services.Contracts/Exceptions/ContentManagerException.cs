namespace TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;

/// <summary>
/// Ошибка менеджера контента
/// </summary>
public abstract class ContentManagerException(string message) : Exception(message);