using AutoMapper;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;
using TrafficProcessingApi.ContentManager.Web.Models;

namespace TrafficProcessingApi.ContentManager.Web.Controllers;

/// <summary>
/// Контроллер для работы с ресурсами
/// </summary>
/// <param name="resourceService"></param>
/// <param name="mapper"></param>
[ApiController]
[Route("[controller]")]
public class ResourceController(IResourceService resourceService, IMapper mapper) : ControllerBase
{

    /// <summary>
    /// Добавить ресурс на сервер
    /// </summary>
    [HttpPost("load")]
    public async Task<IActionResult> AddResource([FromForm]  AddResourceRequest addResourceRequest,  CancellationToken cancellationToken)
    {
        var mappedRequest = mapper.Map<AddResourceModel>(addResourceRequest);
        
        await resourceService.Load(mappedRequest, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Получить данные ресурса по его названию
    /// </summary>
    [HttpGet]
    public async Task<IActionResult> GetResourceByName([FromQuery] string name, CancellationToken cancellationToken)
    {
        var fileModel = await resourceService.GetByName(name, cancellationToken);

        return Ok(fileModel);
    }
    
    /// <summary>
    /// Получить все данные ресурсов
    /// </summary>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    [HttpGet("all")]
    public async Task<IActionResult> GetResourceAll(CancellationToken cancellationToken)
    {
        var fileModel = await resourceService.GetAll(cancellationToken);

        return Ok(fileModel);
    }

    /// <summary>
    /// Получить ресурс по название
    /// </summary>
    [HttpGet("file")]
    public async Task<IActionResult> GetFileByName([FromQuery] string name, CancellationToken cancellationToken)
    {
        var fileModel = await resourceService.GetStreamByFileName(name, cancellationToken);
        
        return File(fileModel.FileStream, fileModel.MimeType, fileModel.FileName );
    }
}