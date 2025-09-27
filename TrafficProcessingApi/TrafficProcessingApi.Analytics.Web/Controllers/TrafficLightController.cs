using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Services.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts.Models;
using TrafficProcessingApi.Analytics.Web.Models;
using TrafficProcessingApi.Common.Mvc.Attributes;

namespace TrafficProcessingApi.Analytics.Web.Controllers;

/// <summary>
/// Контроллер для работы со светофорами
/// </summary>
[ApiController]
[Route("[controller]")]
public class TrafficLightController(ITrafficLightService trafficLightService, IMapper mapper) : ControllerBase
{

    /// <summary>
    /// Получить все светофоры
    /// </summary>
    [HttpGet]
    [ApiOk(typeof(ICollection<TrafficLightModel>))]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        var trafficLights = await trafficLightService.GetAll(cancellationToken);
        return Ok(trafficLights);
    }

    /// <summary>
    /// Получить светофор по идентификатору
    /// </summary>
    [HttpGet("{id:guid}")]
    [ApiOk(typeof(TrafficLightModel))]
    [ApiNotFound]
    public async Task<IActionResult> GetById(Guid id, CancellationToken cancellationToken)
    {
        var trafficLight = await trafficLightService.GetById(id, cancellationToken);
        return Ok(trafficLight);
    }

    /// <summary>
    /// Добавить новый светофор
    /// </summary>
    [HttpPost]
    [ApiOk]
    [ApiNotFound]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> Create(AddTrafficLightRequest addTrafficLightRequest, CancellationToken cancellationToken)
    {
        var addTrafficLightModel = mapper.Map<TrafficLightAddModel>(addTrafficLightRequest);
        await trafficLightService.Create(addTrafficLightModel, cancellationToken);
        return Ok();
    }
    
    /// <summary>
    /// Обновить светофор
    /// </summary>
    [HttpPut("{id:guid}")]
    [ApiOk]
    [ApiNotFound]
    [ApiForbidden]
    [ApiUnauthorized]
    [Authorize]
    public async Task<IActionResult> Update(Guid id, UpdateTrafficLightRequest updateTrafficLightRequest, CancellationToken cancellationToken)
    {
        var addTrafficLightModel = mapper.Map<TrafficLightUpdateModel>(updateTrafficLightRequest);
        addTrafficLightModel.Id = id;
        await trafficLightService.Update(addTrafficLightModel, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Получить все статусы светофора
    /// </summary>
    [HttpGet("TrafficLightStatuses")]
    [ApiOk(typeof(ICollection<TrafficLightStatus>))]
    public async Task<IActionResult> GetStatusAll(CancellationToken cancellationToken)
    {
        var trafficLightsStatuses = await trafficLightService.GetStatusAll(cancellationToken);
        return Ok(trafficLightsStatuses);
    }
    
    /// <summary>
    /// Получить все статусы светофора
    /// </summary>
    [HttpGet("TrafficLightTypes")]
    [ApiOk(typeof(ICollection<TrafficLightType>))]
    public async Task<IActionResult> GetTypesAll(CancellationToken cancellationToken)
    {
        var trafficLightsTypes = await trafficLightService.GetTypeAll(cancellationToken);
        return Ok(trafficLightsTypes);
    }
}