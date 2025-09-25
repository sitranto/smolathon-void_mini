using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;

namespace TrafficProcessingApi.ContentManager.Web.Controllers;

/// <summary>
/// Контроллер для работы с изображениями
/// </summary>
[ApiController]
[Route("[controller]")]
public class PictureController(IPictureService pictureService) : ControllerBase
{

    /// <summary>
    /// Добавить изображение
    /// </summary>
    /// <param name="file"></param>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    [HttpPost]
    [ApiNotAcceptable]
    [ApiOk]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> AddResource( IFormFile file, CancellationToken cancellationToken)
    {
        var fileStream = file.OpenReadStream();
        var model = new AddPictureModel { Name = file.FileName, FileStream = fileStream,  MimeType = file.ContentType };
        await pictureService.Load(model, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Получить изображение по идентификатору
    /// </summary>
    /// <param name="id"></param>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    [HttpGet("{id}")]
    [ApiNotAcceptable]
    [ApiOk]
    [ApiForbidden]
    [ApiNotFound]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> GetById(Guid id, CancellationToken cancellationToken)
    {
        var model = await pictureService.GetPictureStreamById(id, cancellationToken);
        return File(model.FileStream, model.MimeType, model.FileName);
    }

    /// <summary>
    /// Получить все модели изображений
    /// </summary>
    /// <param name="cancellationToken"></param>
    /// <returns></returns>
    [HttpGet]
    [ApiNotAcceptable]
    [ApiOk(typeof(Picture))]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> GetAllPictures(CancellationToken cancellationToken)
    {
        var pictures = await pictureService.GetPicturAll(cancellationToken);
        return Ok(pictures);
    }
}