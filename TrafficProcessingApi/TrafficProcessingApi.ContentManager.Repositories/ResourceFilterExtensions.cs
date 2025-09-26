using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;

namespace TrafficProcessingApi.ContentManager.Repositories;

/// <summary>
/// Фильтр для фильтрации
/// </summary>
public static class ResourceFilterExtensions
{
    /// <summary>
    /// Метод расширения для фильтрации ресурсов
    /// </summary>
    public static IQueryable<Resource> Filter(this IQueryable<Resource> query, ResourceFilter filter)
    {
        if (!string.IsNullOrEmpty(filter.FileName))
        {
            query = query.Where(q => q.Name == filter.FileName);
        }
        
        return query;
    }
}