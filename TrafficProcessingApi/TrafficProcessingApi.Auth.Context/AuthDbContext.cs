using Microsoft.EntityFrameworkCore;
using TrafficProcessingApi.Auth.Context.Contracts;
using TrafficProcessingApi.Auth.Entities.Configurations;
using TrafficProcessingApi.Common.Context;

namespace TrafficProcessingApi.Auth.Context;

public class AuthDbContext(DbContextOptions<AuthDbContext> options)
    : DbContextBase<IAuthEntityConfiguration>(options),
        IAuthReader,
        IAuthWriter,
        IAuthUnitOfWork;