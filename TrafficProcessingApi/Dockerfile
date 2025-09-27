FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY . ./
RUN dotnet restore
RUN dotnet publish "TrafficProcessingApi.Web/TrafficProcessingApi.Web.csproj" -c Release -o /app/publish

FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS runtime
WORKDIR /app
COPY --from=build /app/publish ./
#COPY ./certificates/aspnetapp.pfx /app/certificates/
ENV ASPNETCORE_URLS=http://*:5000
#ENV ASPNETCORE_Kestrel__Certificates__Default__Path=/app/certificates/aspnetapp.pfx
#ENV ASPNETCORE_Kestrel__Certificates__Default__Password=MyPassword
EXPOSE 5000
ENTRYPOINT ["dotnet", "TrafficProcessingApi.Web.dll"]
