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
    public string Name { get; set; } = string.Empty;
    
    /// <summary>
    /// Описание файла
    /// </summary>
    public string Description { get; set; } = string.Empty;
    
    /// <summary>
    /// Размер файла в байтах
    /// </summary>
    public int BytesCount { get; set; }
    
    /// <summary>
    /// Дата добавляение
    /// </summary>
    public DateTime CreatedDate { get; set; }
    
}