using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Analytics.Services.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts.Models.FineStatistic;
using TrafficProcessingApi.Analytics.Web.Models;
using TrafficProcessingApi.Common.Mvc.Attributes;

namespace TrafficProcessingApi.Analytics.Web.Controllers;

/// <summary>
/// Работа с информацией по штрафам
/// </summary>
[ApiController]
[Route("[controller]")]
public class FineStatisticController(
    IFineStatisticManager fineStatisticManager,
    IAnalyticsValidateService validateService,
    IMapper mapper) : ControllerBase
{
    /// <summary>
    /// Получить общую информацию по штрафам без чувствительной информации
    /// </summary>
    [HttpGet]
    [ApiOk(typeof(FineStatisticSummaryApiModel))]
    public async Task<IActionResult> GetFineStatisticByRange(DateOnly from, DateOnly to,
        CancellationToken cancellationToken)
    {
        if (from > to)
        {
            (from, to) = (to, from);
        }
        var summary = await fineStatisticManager.GetFineStatisticsInRange(from, to, cancellationToken);
        
        return Ok(mapper.Map<FineStatisticSummaryApiModel>(summary));
    }

    /// <summary>
    /// Добавить статистику штрафов
    /// </summary>
    [HttpPost]
    [ApiOk]
    [Authorize]
    [ApiForbidden]
    [ApiValidation]
    [ApiUnauthorized]
    public async Task<IActionResult> AddFineStatistic(FineStatisticCreateApiModel request,
        CancellationToken cancellationToken)
    {
        var mapped = mapper.Map<FineStatisticCreateModel>(request);
        await validateService.ValidateAsync(mapped, cancellationToken);
        await fineStatisticManager.AddFineStatistic(mapped, cancellationToken);
        return Ok();
    }

    
    /// <summary>
    /// Обновить информацию о штрафе
    /// </summary>
    [HttpPut("{id:guid}")]
    [ApiOk]
    [Authorize]
    [ApiForbidden]
    [ApiUnauthorized]
    [ApiValidation]
    [ApiNotFound]
    public async Task<IActionResult> UpdateFineStatistic(Guid id, FineStatisticCreateApiModel request, CancellationToken cancellationToken)
    {
        var mapped = mapper.Map<FineStatisticUpdateModel>(request);
        mapped.Id = id;
        await validateService.ValidateAsync(mapped, cancellationToken);
        await fineStatisticManager.UpdateFineStatistic(mapped, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Удалить запись о статистике за день
    /// </summary>
    [HttpDelete("{id:guid}")]
    [ApiOk]
    [Authorize]
    [ApiUnauthorized]
    [ApiForbidden]
    [ApiNotFound]
    public async Task<IActionResult> RemoveFineStatistic(Guid id, CancellationToken cancellationToken)
    {
        await fineStatisticManager.RemoveFineStatistic(id, cancellationToken);
        return Ok();
    }
}