using AutoMapper;
using TrafficProcessingApi.Analytics.Context.Contracts;
using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts.Exceptions;
using TrafficProcessingApi.Analytics.Services.Contracts.Models;
using TrafficProcessingApi.Common.Core.Contracts;

namespace TrafficProcessingApi.Analytics.Services;

public class TrafficLightService(ITrafficLightReadRepository trafficLightReadRepository, IMapper mapper,
    ITrafficLightWriteRepository trafficLightWriteRepository, IAnalyticsUnitOfWork unitOfWork, IIdentityProvider identityProvider
    , ITrafficLightStatusReadRepository trafficLightStatusReadRepository, ITrafficLightTypeReadRepository trafficLightTypeReadRepository) : ITrafficLightService, IAnalyticsServicesAnchor
{
    public async Task<TrafficLightModel> GetById(Guid id, CancellationToken cancellationToken)
    {
        var trafficLight = await trafficLightReadRepository.GetById(id, cancellationToken)
                           ?? throw new AnalitycsNotFoundException();
        
        return mapper.Map<TrafficLightModel>(trafficLight);
    }

    public async Task<ICollection<TrafficLightModel>> GetAll(CancellationToken cancellationToken)
    {
        var trafficLights = await trafficLightReadRepository.GetAll(cancellationToken);
        return mapper.Map<ICollection<TrafficLightModel>>(trafficLights);
    }

    public async Task Create(TrafficLightAddModel addModel, CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeTrafficLight();
        _ = await trafficLightStatusReadRepository.GetById(addModel.TrafficLightStatusId, cancellationToken)
            ?? throw new AnalitycsNotFoundException();
        
        _ = await trafficLightTypeReadRepository.GetById(addModel.TrafficLightTypeId, cancellationToken)
            ?? throw new AnalitycsNotFoundException();
        
        var trafficLight = mapper.Map<TrafficLight>(addModel);
        trafficLightWriteRepository.Add(trafficLight);
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    public async Task Update(TrafficLightUpdateModel updateModel, CancellationToken cancellationToken)
    {
        ThrowIfCannotChangeTrafficLight();
        var trafficLight = await trafficLightReadRepository.GetById(updateModel.Id, cancellationToken)
                           ?? throw new AnalitycsNotFoundException();
        
        _ = await trafficLightStatusReadRepository.GetById(updateModel.TrafficLightStatusId, cancellationToken)
            ?? throw new AnalitycsNotFoundException();
        
        _ = await trafficLightTypeReadRepository.GetById(updateModel.TrafficLightTypeId, cancellationToken)
            ?? throw new AnalitycsNotFoundException();
        
        trafficLight.Adress = updateModel.Adress;
        trafficLight.Year = updateModel.Year;
        trafficLight.TrafficLightTypeId = updateModel.TrafficLightTypeId;
        trafficLight.TrafficLightStatusId = updateModel.TrafficLightStatusId;
        
        trafficLightWriteRepository.Update(trafficLight);
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    public async Task<ICollection<TrafficLightStatus>> GetStatusAll(CancellationToken cancellationToken)
    {
        return await trafficLightStatusReadRepository.GetAll(cancellationToken);
    }

    public async Task<ICollection<TrafficLightType>> GetTypeAll(CancellationToken cancellationToken)
    {
        return await trafficLightTypeReadRepository.GetAll(cancellationToken);
    }
    
    private void ThrowIfCannotChangeTrafficLight()
    {
        if (identityProvider.Role != IdentityConstants.EditorRole && identityProvider.Role != IdentityConstants.AdminRole)
        {
            throw new AnalitycsAccessException();
        }
    }
}