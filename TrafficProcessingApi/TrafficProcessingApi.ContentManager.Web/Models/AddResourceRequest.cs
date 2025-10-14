using Microsoft.AspNetCore.Http;

namespace TrafficProcessingApi.ContentManager.Web.Models;

/// <summary>
/// Модель запроса на добавления файла
/// </summary>
public class AddResourceRequest
{
    /// <summary>
    /// Описание файла
    /// </summary>
    public required string Description { get; set; }
    
    /// <summary>
    /// Файл
    /// </summary>
    public required IFormFile File { get; set; }
}