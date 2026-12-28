using PortfolioWebsite.Core.ViewModels;

namespace PortfolioWebsite.Core.Interfaces
{
    public interface IFormService
    {
        public Task<bool> SendFormResponse(FormRequest request);
    }
}
