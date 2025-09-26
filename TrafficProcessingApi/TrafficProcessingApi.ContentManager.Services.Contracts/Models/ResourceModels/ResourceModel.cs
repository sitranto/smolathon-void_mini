namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.ResourceModels;

/// <summary>
/// DTO-модель ресурса для сервисов
/// </summary>
public class ResourceModel
{
    public Guid Id { get; set; }
    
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
    /// Дата добавления
    /// </summary>
    public DateTime CreatedDate { get; set; }
    
}