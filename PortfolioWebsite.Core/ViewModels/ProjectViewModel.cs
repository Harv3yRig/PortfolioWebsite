using Umbraco.Cms.Core.Models;
using Umbraco.Cms.Core.Models.PublishedContent;

namespace PortfolioWebsite.Core.ViewModels
{
    public class ProjectViewModel
    {
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public MediaWithCrops Image { get; set; }
        public Link Url { get; set; } = new Link();
    }
}
