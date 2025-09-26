using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Core.Contracts;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.ResourceModels;
using TrafficProcessingApi.ContentManager.Web.Models;

namespace TrafficProcessingApi.ContentManager.Web.Controllers;

/// <summary>
/// Контроллер для работы с ресурсами
/// </summary>
[ApiController]
[Route("[controller]")]
// ReSharper disable once ParameterOnlyUsedForPreconditionCheck.Local
public class ResourceController(IResourceService resourceService, IMapper mapper, IIdentityProvider identityProvider) : ControllerBase
{

    /// <summary>
    /// Добавить ресурс на сервер
    /// </summary>
    [HttpPost("Load")]
    [ApiNotAcceptable]
    [ApiOk]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> AddResource([FromForm] AddResourceRequest addResourceRequest,  CancellationToken cancellationToken)
    {
        CheckRole();
        var mappedRequest = mapper.Map<AddResourceModel>(addResourceRequest);
        
        await resourceService.Load(mappedRequest, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Удалить ресурс по идентификатору
    /// </summary>
    [HttpDelete("{id:guid}")]
    [ApiOk]
    [ApiNotFound]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> Remove(Guid id, CancellationToken cancellationToken)
    {
        CheckRole();
        await resourceService.DeleteById(id, cancellationToken);
        return Ok();
    }
    
    /// <summary>
    /// Получить данные ресурса по его названию
    /// </summary>
    [HttpGet]
    [ApiOk(typeof(ResourceModel))]
    [ApiNotFound]
    public async Task<IActionResult> GetResourceByName([FromQuery] string name, CancellationToken cancellationToken)
    {
        var fileModel = await resourceService.GetByName(name, cancellationToken);

        return Ok(fileModel);
    }
    
    /// <summary>
    /// Получить все данные ресурсов
    /// </summary>
    [HttpGet("All")]
    [ApiOk(typeof(ICollection<ResourceModel>))]
    public async Task<IActionResult> GetResourceAll([FromQuery] ResourceFilter filter ,CancellationToken cancellationToken)
    {
        var fileModel = await resourceService.GetAll(filter, cancellationToken);

        return Ok(fileModel);
    }

    /// <summary>
    /// Получить ресурс по название
    /// </summary>
    [HttpGet("File")]
    [ApiOk]
    [ApiNotFound]
    public async Task<IActionResult> GetFileByName([FromQuery] string name, CancellationToken cancellationToken)
    {
        var fileModel = await resourceService.GetStreamByFileName(name, cancellationToken);
        
        return File(fileModel.FileStream, fileModel.MimeType, fileModel.FileName );
    }
    
    private void CheckRole()
    {
        if (identityProvider.Role != IdentityConstants.AdminRole && identityProvider.Role != IdentityConstants.EditorRole)
        {
            throw new ContentManagerAccessException();
        }
    }
}