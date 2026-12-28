using PortfolioWebsite.Core.Interfaces;
using PortfolioWebsite.Core.Services;
using PortfolioWebsite.Core.ViewModels;

namespace PortfolioWebsite;

public static class DependencyInjection
{
    public static IServiceCollection AddPortfolioServices(
        this IServiceCollection services,
        IConfiguration configuration)
    {
        services.AddOptions<MailgunSettings>()
            .Bind(configuration.GetSection("Mailgun"));
        services.AddScoped<IFormService, FormService>();

        return services;
    }
}
