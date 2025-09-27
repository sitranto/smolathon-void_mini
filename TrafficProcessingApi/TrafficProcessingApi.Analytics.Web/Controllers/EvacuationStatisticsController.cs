using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Analytics.Services.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts.Models;
using TrafficProcessingApi.Common.Mvc.Attributes;

namespace TrafficProcessingApi.Analytics.Web.Controllers;

/// <summary>
/// Контроллер для работы с данными эвакуации
/// </summary>
[ApiController]
[Route("[controller]")]
public class EvacuationStatisticsController(IEvacuationStatisticsService evacuationStatisticsService) : ControllerBase
{

    /// <summary>
    /// Получить статистику эвакуация за период с доходом
    /// </summary>
    [HttpGet("ForAdmin")]
    [ApiOk(typeof(SummaryEvacuationStatisticsAdminModel))]
    [Authorize]
    [ApiUnauthorized]
    [ApiForbidden]
    public async Task<IActionResult> GetForAdmin(DateOnly from, DateOnly to, CancellationToken cancellationToken)
    {
        if (from > to)
        {
            (from, to) = (to, from);
        }

        var summary = await evacuationStatisticsService.GetSummaryEvacuationStatisticsForAdmin(from, to, cancellationToken);
        return Ok(summary);
    }
    
    /// <summary>
    /// Получить статистику эвакуация за период
    /// </summary>
    [HttpGet("ForUser")]
    [ApiOk(typeof(SummaryEvacuationStatisticsModel))]
    public async Task<IActionResult> GetForUser(DateOnly from, DateOnly to, CancellationToken cancellationToken)
    {
        if (from > to)
        {
            (from, to) = (to, from);
        }

        var summary = await evacuationStatisticsService.GetSummaryEvacuationStatistics(from, to, cancellationToken);
        return Ok(summary);
    }
}