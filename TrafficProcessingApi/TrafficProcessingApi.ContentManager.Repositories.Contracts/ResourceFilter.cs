namespace TrafficProcessingApi.ContentManager.Repositories.Contracts;

/// <summary>
/// Фильтр для ресурса
/// </summary>
public class ResourceFilter
{
    /// <summary>
    /// Название файла
    /// </summary>
    public string FileName { get; set; } = string.Empty;
}