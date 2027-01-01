using System.Text.Json;
using System.Text.Json.Serialization;

namespace PortfolioWebsite.Core.ViewModels
{
    public static class JsonSerializerOptionsProvider
    {
        public static JsonSerializerOptions Options { get; } = new()
        {
            PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
            DefaultIgnoreCondition = JsonIgnoreCondition.WhenWritingNull
        };
    }
}
