namespace TrafficProcessingApi.Analytics.Services.Contracts.Exceptions;

public abstract class AnalitycsException : Exception
{
    protected AnalitycsException(string message) : base(message)
    {
    }

    protected AnalitycsException()
    {
        
    }
}