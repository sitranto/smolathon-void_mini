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
public class FineStatisticController(IFineStatisticManager fineStatisticManager, IMapper mapper) : ControllerBase
{
    /// <summary>
    /// Получить общую информацию по штрафам без чувствительной информации
    /// </summary>
    [HttpGet]
    [ApiOk(typeof(FineStatisticSummaryApiModel))]
    public async Task<IActionResult> GetFineStatisticByRange(DateOnly from, DateOnly to,
        CancellationToken cancellationToken)
    {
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
    [ApiUnauthorized]
    public async Task<IActionResult> AddFineStatistic(FineStatisticCreateApiModel request,
        CancellationToken cancellationToken)
    {
        var mapped = mapper.Map<FineStatisticCreateModel>(request);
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
    [ApiNotFound]
    public async Task<IActionResult> UpdateFineStatistic(Guid id, FineStatisticCreateApiModel request, CancellationToken cancellationToken)
    {
        var mapped = mapper.Map<FineStatisticUpdateModel>(request);
        mapped.Id = id;
        await fineStatisticManager.UpdateFineStatistic(mapped, cancellationToken);
        return Ok();
    }
}