using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Vacancies;
using TrafficProcessingApi.ContentManager.Web.Models;

namespace TrafficProcessingApi.ContentManager.Web.Controllers;

/// <summary>
/// Контроллер для работы с вакансиями
/// </summary>
[ApiController]
[Route("[controller]")]
public class VacancyController(IVacancyService vacancyService, IMapper mapper) : ControllerBase
{

    /// <summary>
    /// Получить вакансию по идентификатору
    /// </summary>
    [HttpGet("{id:guid}")]
    [ApiOk(typeof(Vacancy))]
    [ApiNotFound]
    public async Task<IActionResult> GetById(Guid id, CancellationToken cancellationToken)
    {
        var vacancy = await vacancyService.GetById(id, cancellationToken);
        return Ok(vacancy);
    }

    /// <summary>
    /// Получить все вакансии
    /// </summary>
    [HttpGet("All")]
    [ApiOk(typeof(ICollection<VacancyModel>))]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        var vacancies = await vacancyService.GetAll(cancellationToken);
        return Ok(vacancies);
    }

    /// <summary>
    /// Удалить вакансию по идентификатору
    /// </summary>
    [HttpDelete("{id:guid}")]
    [ApiOk]
    [ApiNotFound]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
    {
        await vacancyService.Delete(id, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Добавить вакансию
    /// </summary>
    [HttpPost]
    [ApiOk]
    [ApiNotFound]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> Create([FromBody] AddVacancyRequest vacancy, CancellationToken cancellationToken)
    {
        var vacancyModel = mapper.Map<VacancyCreateModel>(vacancy);
        await vacancyService.Create(vacancyModel, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Обновить вакансию
    /// </summary>
    [HttpPut("{id:guid}")]
    [ApiOk]
    [ApiNotFound]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> Update(Guid id, UpdateVacancyRequest vacancy,
        CancellationToken cancellationToken)
    {
        var vacancyModel = mapper.Map<VacancyUpdateModel>(vacancy);
        vacancyModel.Id = id;
        await vacancyService.Update(vacancyModel, cancellationToken);
        return Ok();
    }
}