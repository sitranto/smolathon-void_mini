using TrafficProcessingApi.Auth.Context;
using TrafficProcessingApi.Auth.Web;
using TrafficProcessingApi.Common.Context.Extensions;

namespace TrafficProcessingApi.Web;

public class Program
{
    public static void Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);
        var connectionString = builder.Configuration.GetConnectionString("DefaultConnection")!;

        builder.Services.AddContext<AuthDbContext>(connectionString);

        builder.Services.ConfigureAuth(builder.Configuration);

        builder.Services.AddControllers(opts =>
        {
            opts.Filters.Add<AuthExceptionFilter>();
        });
        builder.Services.AddEndpointsApiExplorer();
        builder.Services.AddSwaggerGen();

        var app = builder.Build();

        // Configure the HTTP request pipeline.
        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
        }

        app.UseHttpsRedirection();
        app.MapControllers();

        app.Run();
    }
}