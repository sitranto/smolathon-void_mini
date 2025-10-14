using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Web.Models;

namespace TrafficProcessingApi.ContentManager.Web.Controllers;

/// <summary>
/// Работа с текстовым наполнением сайта
/// </summary>
[ApiController]
[Route("[controller]")]
public class TextContentController(ITextContentService textContentService, IMapper mapper) : ControllerBase
{
    /// <summary>
    /// Получить текстовое значение по имени элемента страницы
    /// </summary>
    [HttpGet("{name}")]
    [ApiOk(typeof(TextContentApiModel))]
    [ApiNotFound]
    public async Task<IActionResult> GetTextContentByName(string name, CancellationToken cancellationToken)
    {
        var textContent = await textContentService.GetTextContentByName(name, cancellationToken);
        
        return Ok(mapper.Map<TextContentApiModel>(textContent));
    }

    /// <summary>
    /// Создать или обновить текстовое значение
    /// </summary>
    [HttpPost]
    [Authorize]
    [ApiOk]
    [ApiForbidden]
    [ApiUnauthorized]
    public async Task<IActionResult> SetTextContent(CreateTextContextApiModel request, CancellationToken cancellationToken)
    {
        await textContentService.CreateOrUpdateTextContent(request.Name, request.Value, cancellationToken);
        return Ok();
    }
}