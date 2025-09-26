using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Materials;

namespace TrafficProcessingApi.ContentManager.Services.Contracts;

/// <summary>
/// Интерфейс сервиса материалов
/// </summary>
public interface IMaterialService
{
    /// <summary>
    /// Получить материал по идентификатору
    /// </summary>
    public Task<MaterialModel> GetById(Guid id, CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все теги
    /// </summary>
    public Task<ICollection<Tag>> GetTags(CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все типы материалов
    /// </summary>
    public Task<ICollection<MaterialType>> GetAllMaterialTypes(CancellationToken cancellationToken);
    
    /// <summary>
    /// Получить все материалы по названию типа
    /// </summary>
    public Task<ICollection<MaterialModel>> GetAll(string materialTypeName, CancellationToken cancellationToken);
    
    /// <summary>
    /// Создать материал
    /// </summary>
    public Task Create(AddMaterialModel material, CancellationToken cancellationToken);
    
    /// <summary>
    /// Удалить новость по идентификатору
    /// </summary>
    /// <param name="id"></param>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    public Task Delete(Guid id, CancellationToken cancellationToken);
    
    /// <summary>
    /// Обновить новость
    /// </summary>
    public Task Update(UpdateMaterialModel updateMaterialModel, CancellationToken cancellationToken);
}