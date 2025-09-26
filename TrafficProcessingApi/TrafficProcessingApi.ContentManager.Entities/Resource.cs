using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.ContentManager.Entities;

/// <summary>
/// Сущность ресурса
/// </summary>
public class Resource : EntityBase
{
    /// <summary>
    /// Название файла
    /// </summary>
    public required string Name { get; set; }
    
    /// <summary>
    /// Описание файла
    /// </summary>
    public required string Description { get; set; }
    
    /// <summary>
    /// Размер файла в байтах
    /// </summary>
    public int BytesCount { get; set; }
    
    /// <summary>
    /// Mime type файла
    /// </summary>
    public required string MimeType { get; set; }
    
    /// <summary>
    /// Дата добавления
    /// </summary>
    public DateTime CreatedDate { get; set; }
    
}