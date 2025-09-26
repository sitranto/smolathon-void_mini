namespace TrafficProcessingApi.ContentManager.Web.Models;

/// <summary>
/// Модель обновлениия материала
/// </summary>
public class UpdateMaterialRequest : AddMaterialRequest
{
    /// <summary>
    /// Идентификатор материала
    /// </summary>
    public required Guid Id { get; set; }
}