using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Entities.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Materials;
using TrafficProcessingApi.ContentManager.Web.Models;

namespace TrafficProcessingApi.ContentManager.Web.Controllers;

/// <summary>
/// Контроллер для работы с материалами
/// </summary>
[ApiController]
[Route("[controller]")]
public class MaterialController(IMaterialService materialService, IMapper mapper ) : ControllerBase
{
    /// <summary>
    /// Получить материал по его идентификатору
    /// </summary>
    [HttpGet("{id:guid}")]
    [ApiNotFound]
    [ApiOk(typeof(MaterialModel))]
    public async Task<IActionResult> GetById(Guid id, CancellationToken cancellationToken)
    {
        var material = await materialService.GetById(id, cancellationToken);
        return Ok(material);
    }

    /// <summary>
    /// Получить все типы материалов
    /// </summary>
    [HttpGet("MaterialTypes")]
    [ApiOk(typeof(ICollection<MaterialType>))]
    public async Task<IActionResult> GetAllMaterialTypes(CancellationToken cancellationToken)
    {
        var materialTypes = await materialService.GetAllMaterialTypes(cancellationToken);
        return Ok(materialTypes);
    }

    /// <summary>
    /// Получить все теги
    /// </summary>
    [HttpGet("Tags")]
    [ApiOk(typeof(ICollection<Tag>))]
    public async Task<IActionResult> GetAllTag(CancellationToken cancellationToken)
    {
        var tags = await materialService.GetTags(cancellationToken);
        return Ok(tags);
    }

    /// <summary>
    /// Получить все новости
    /// </summary>
    [HttpGet("News")]
    [ApiOk(typeof(ICollection<MaterialModel>))]
    public async Task<IActionResult> GetAllNews(CancellationToken cancellationToken)
    {
        var materials = await materialService.GetAll(MaterialTypeConstants.NewsName,  cancellationToken);
        return Ok(materials);
    }
    
    /// <summary>
    /// Получить все статьи
    /// </summary>
    [HttpGet("Articles")]
    [ApiOk(typeof(ICollection<MaterialModel>))]
    public async Task<IActionResult> GetAllArticles(CancellationToken cancellationToken)
    {
        var materials = await materialService.GetAll(MaterialTypeConstants.ArticleName, cancellationToken);
        return Ok(materials);
    }

    /// <summary>
    /// Удалить материал
    /// </summary>
    [HttpDelete("{id:guid}")]
    [ApiOk]
    [ApiNotFound]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
    {
        await materialService.Delete(id, cancellationToken);
        return Ok();
    }
    
    /// <summary>
    /// Добавить пост
    /// </summary>
    [HttpPost]
    [ApiOk]
    [ApiNotFound]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> Load(AddMaterialRequest material, CancellationToken cancellationToken)
    {
        var model = mapper.Map<AddMaterialRequest, AddMaterialModel>(material);
        await materialService.Create(model, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Обновить материал
    /// </summary>
    [HttpPut("{id:guid}")]
    [ApiOk]
    [ApiNotFound]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> Update(Guid id, AddMaterialRequest materialRequest,
        CancellationToken cancellationToken)
    {
        var material = mapper.Map<UpdateMaterialModel>(materialRequest);
        material.Id = id;
        await materialService.Update(material, cancellationToken);
        return Ok();
    }
}