using AutoMapper;
using TrafficProcessingApi.Analytics.Context.Contracts;
using TrafficProcessingApi.Analytics.Entities;
using TrafficProcessingApi.Analytics.Repositories.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts;
using TrafficProcessingApi.Analytics.Services.Contracts.Exceptions;
using TrafficProcessingApi.Analytics.Services.Contracts.Models.FineStatistic;
using TrafficProcessingApi.Common.Core.Contracts;

namespace TrafficProcessingApi.Analytics.Services;

public class FineStatisticManager(
    IFineStatisticReadRepository fineStatisticsReadRepository,
    IFineStatisticWriteRepository fineStatisticsWriteRepository,
    IAnalyticsUnitOfWork unitOfWork,
    IIdentityProvider identityProvider,
    IMapper mapper) 
    : IFineStatisticManager,
    IAnalyticsServicesAnchor
{
    async Task<FineStatisticSummaryModel> IFineStatisticManager.GetFineStatisticsInRange(DateOnly from, DateOnly to,
        CancellationToken cancellationToken)
    {
        var statistics = await fineStatisticsReadRepository.GetForDateRange(from, to, cancellationToken);
        
        return mapper.Map<FineStatisticSummaryModel>(statistics); 
    }

    async Task IFineStatisticManager.AddFineStatistic(FineStatisticCreateModel createModel, CancellationToken cancellationToken)
    {
        CheckRole();
        var entity = mapper.Map<FineStatistic>(createModel);
        fineStatisticsWriteRepository.Add(entity);
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    async Task IFineStatisticManager.UpdateFineStatistic(FineStatisticUpdateModel updateModel, CancellationToken cancellationToken)
    {
        CheckRole();
        var entity = await fineStatisticsReadRepository.GetById(updateModel.Id, cancellationToken)
                     ?? throw new AnalitycsNotFoundException();
        
        entity.Date = updateModel.Date;
        entity.ResolutionCount = updateModel.ResolutionCount;
        entity.ViolationsCount = updateModel.ViolationsCount;
        entity.CollectedAmount = updateModel.CollectedAmount;
        entity.TotalAmount = updateModel.TotalAmount;
        
        fineStatisticsWriteRepository.Update(entity);
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    async Task IFineStatisticManager.RemoveFineStatistic(Guid id, CancellationToken cancellationToken)
    {
        CheckRole();
        var entity = await fineStatisticsReadRepository.GetById(id, cancellationToken)
            ?? throw new AnalitycsNotFoundException();
        
        fineStatisticsWriteRepository.Delete(entity);
        await unitOfWork.SaveChangesAsync(cancellationToken);
    }

    private void CheckRole()
    {
        if (identityProvider.Role != IdentityConstants.AdminRole)
        {
            throw new AnalitycsAccessException();
        }
    }
}