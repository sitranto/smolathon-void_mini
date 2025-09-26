using TrafficProcessingApi.Common.Entities.Contracts;

namespace TrafficProcessingApi.Auth.Entities;

/// <summary>
/// Роль пользователя
/// </summary>
public class Role : EntityBase
{
    public required string Name { get; set; }
}