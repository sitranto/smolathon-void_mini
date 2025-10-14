using AutoMapper;
using TrafficProcessingApi.Common.Core.Contracts;
using TrafficProcessingApi.ContentManager.Context.Contracts;
using TrafficProcessingApi.ContentManager.Entities;
using TrafficProcessingApi.ContentManager.Repositories.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts;
using TrafficProcessingApi.ContentManager.Services.Contracts.Exceptions;
using TrafficProcessingApi.ContentManager.Services.Contracts.Models;

namespace TrafficProcessingApi.ContentManager.Services;

/// <inheritdoc cref="ITextContentService" />
public class TextContentService(
    // ReSharper disable once ParameterOnlyUsedForPreconditionCheck.Local
    IIdentityProvider identityProvider,
    ITextContentReadRepository textContentReadRepository,
    ITextContentWriteRepository textContentWriteRepository,
    IMapper mapper,
    IContentManagerUnitOfWork unitOfWork) 
    : ITextContentService, IContentManagerServicesAnchor
{
    async Task<TextContentModel> ITextContentService.GetTextContentByName(string name, CancellationToken cancellationToken)
    {
        var textContent = await textContentReadRepository.GetTextContentByName(name, cancellationToken)
                          ?? throw new ContentManagerNotFoundException();
        return mapper.Map<TextContentModel>(textContent);
    }

    async Task ITextContentService.CreateOrUpdateTextContent(string name, string newVal, CancellationToken cancellationToken)
    {
        if (identityProvider.Role != IdentityConstants.AdminRole && identityProvider.Role != IdentityConstants.EditorRole)
        {
            throw new ContentManagerAccessException();
        }
        
        var toUpdate = await textContentReadRepository.GetTextContentByName(name, cancellationToken);

        if (toUpdate is null)
        {
            var toCreate = new TextContent { Id = name, Value = newVal };
            textContentWriteRepository.Add(toCreate);
        }
        else
        {
            toUpdate.Value = newVal;
            textContentWriteRepository.Update(toUpdate);
        }
        
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }
}