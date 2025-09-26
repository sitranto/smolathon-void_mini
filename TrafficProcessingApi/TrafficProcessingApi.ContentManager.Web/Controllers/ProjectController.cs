using AutoMapper;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TrafficProcessingApi.Common.Mvc.Attributes;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models.Projects;
using TrafficProcessingApi.ContentManager.Web.Models;

namespace TrafficProcessingApi.ContentManager.Web.Controllers;

/// <summary>
/// Работа с проектами
/// </summary>
[ApiController] 
[Route("[controller]")]
public class ProjectController(
    IProjectService projectService,
    IMapper mapper,
    IContentManagerValidateService validateService) : ControllerBase
{
    /// <summary>
    /// Получить все проекты
    /// </summary>
    [HttpGet]
    [ApiOk(typeof(List<ProjectApiModel>))]
    public async Task<IActionResult> GetProjects(CancellationToken cancellationToken)
    {
        var projects = await projectService.GetAllProjects(cancellationToken);
        return Ok(mapper.Map<List<ProjectApiModel>>(projects));
    }

    /// <summary>
    /// Создать проект
    /// </summary>
    [HttpPost]
    [Authorize]
    [ApiOk]
    [ApiNotAcceptable]
    [ApiNotFound]
    [ApiUnauthorized]
    [ApiForbidden]
    public async Task<IActionResult> CreateProject(ProjectCreateApiModel request, CancellationToken cancellationToken)
    {
        var mappedRequest = mapper.Map<ProjectCreateModel>(request);
        await validateService.ValidateAsync(mappedRequest, cancellationToken);
        await projectService.CreateProject(mappedRequest, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Изменить проект
    /// </summary>
    [HttpPut("{id:guid}")]
    [Authorize]
    [ApiOk]
    [ApiNotAcceptable]
    [ApiNotFound]
    [ApiUnauthorized]
    [ApiForbidden]
    public async Task<IActionResult> UpdateProject(Guid id, ProjectCreateApiModel request, CancellationToken cancellationToken)
    {
        var mappedRequest = mapper.Map<ProjectUpdateModel>(request);
        mappedRequest.Id = id;
        await validateService.ValidateAsync(mappedRequest, cancellationToken);
        await projectService.UpdateProject(mappedRequest, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Удалить проект
    /// </summary>
    [HttpDelete("{id:guid}")]
    [Authorize]
    [ApiOk]
    [ApiNotFound]
    [ApiUnauthorized]
    [ApiForbidden]
    public async Task<IActionResult> DeleteProject(Guid id, CancellationToken cancellationToken)
    {
        await projectService.RemoveProject(id, cancellationToken);

        return Ok();
    }
    
    /// <summary>
    /// Получить все статусы проектов
    /// </summary>
    [HttpGet("Status")]
    [ApiOk(typeof(List<ProjectStatusApiModel>))]
    public async Task<IActionResult> GetProjectStatuses(CancellationToken cancellationToken)
    {
        var statuses = await projectService.GetProjectStatuses(cancellationToken);
        return Ok(mapper.Map<List<ProjectStatusApiModel>>(statuses));
    }

    /// <summary>
    /// Создать статус для проекта
    /// </summary>
    [HttpPost("Status")]
    [Authorize]
    [ApiOk]
    [ApiNotAcceptable]
    [ApiUnauthorized]
    [ApiForbidden]
    public async Task<IActionResult> CreateStatus(ProjectStatusCreateApiModel request, CancellationToken cancellationToken)
    {
        var mappedRequest = mapper.Map<ProjectStatusCreateModel>(request);
        await validateService.ValidateAsync(mappedRequest, cancellationToken);
        await projectService.AddProjectStatus(mappedRequest, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Изменить статус
    /// </summary>
    [HttpPut("Status/{id:guid}")]
    [Authorize]
    [ApiOk]
    [ApiNotAcceptable]
    [ApiNotFound]
    [ApiUnauthorized]
    [ApiForbidden]
    public async Task<IActionResult> UpdateStatus(Guid id, ProjectStatusCreateApiModel request, CancellationToken cancellationToken)
    {
        var mappedRequest = mapper.Map<ProjectStatusUpdateModel>(request);
        mappedRequest.Id = id;
        await validateService.ValidateAsync(mappedRequest, cancellationToken);
        await projectService.UpdateProjectStatus(mappedRequest, cancellationToken);
        return Ok();
    }

    /// <summary>
    /// Удалить статус проектов
    /// </summary>
    [HttpDelete("Status/{id:guid}")]
    [Authorize]
    [ApiOk]
    [ApiNotFound]
    [ApiUnauthorized]
    [ApiForbidden]
    public async Task<IActionResult> DeleteStatus(Guid id, CancellationToken cancellationToken)
    {
        await projectService.RemoveProjectStatus(id, cancellationToken);

        return Ok();
    }
}