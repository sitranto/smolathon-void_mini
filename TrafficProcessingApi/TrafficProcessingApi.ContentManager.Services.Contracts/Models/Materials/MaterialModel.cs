namespace TrafficProcessingApi.ContentManager.Services.Contracts.Models.Materials;

public class MaterialModel
{
    /// <summary>
    /// Идентификатор
    /// </summary>
    public Guid Id { get; set; }
    
    /// <summary>
    /// Заголовок
    /// </summary>
    public required string Title { get; set; }
    
    /// <summary>
    /// Содержание материала
    /// </summary>
    public required string Content { get; set; }
    
    /// <summary>
    /// Краткое содержание
    /// </summary>
    public required string Preview { get; set; }
    
    /// <summary>
    /// Является ли материал активным
    /// </summary>
    public bool IsActive { get; set; } 
    
    /// <summary>
    /// Идентификатор изображения
    /// </summary>
    public Guid PictureId { get; set; }
    
    /// <summary>
    /// Дата создания
    /// </summary>
    public DateTime CreatedDate { get; set; }
    
    /// <summary>
    /// Тип материала
    /// </summary>
    public required string MaterialTypeName { get; set; }
    
    /// <summary>
    /// Идентификатор типа материала
    /// </summary>
    public Guid MaterialTypeId { get; set; }
    
    /// <summary>
    /// Идентификатор тега
    /// </summary>
    public Guid TagId { get; set; }
    
    /// <summary>
    /// Тег материала
    /// </summary>
    public required string TagName { get; set; }
}