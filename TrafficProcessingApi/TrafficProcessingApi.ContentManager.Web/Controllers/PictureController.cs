using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Pictures;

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
    [HttpPost]
    [ApiNotAcceptable]
    [ApiOk]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> AddPicture(IFormFile file, CancellationToken cancellationToken)
    {
        var fileStream = file.OpenReadStream();
        var model = new AddPictureModel { Name = file.FileName, FileStream = fileStream,  MimeType = file.ContentType };
        await pictureService.Load(model, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Удалить изображение по идентификатору
    /// </summary>
    [HttpDelete("{id:guid}")]
    [ApiOk]
    [ApiNotFound]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
    {
        await pictureService.Delete(id, cancellationToken);
        return Ok();
    }
    
    /// <summary>
    /// Получить изображение по идентификатору
    /// </summary>
    [HttpGet("{id:guid}")]
    [ApiOk]
    [ApiNotFound]
    public async Task<IActionResult> GetById(Guid id, CancellationToken cancellationToken)
    {
        var model = await pictureService.GetPictureById(id, cancellationToken);
        return File(model.FileStream, model.MimeType, model.FileName);
    }

    /// <summary>
    /// Получить все модели изображений
    /// </summary>
    [HttpGet]
    [ApiOk(typeof(ICollection<Picture>))]
    public async Task<IActionResult> GetAllPictures(CancellationToken cancellationToken)
    {
        var pictures = await pictureService.GetPicturAll(cancellationToken);
        return Ok(pictures);
    }
}