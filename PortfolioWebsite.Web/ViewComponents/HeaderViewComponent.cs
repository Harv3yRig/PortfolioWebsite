using Microsoft.AspNetCore.Mvc;
using Umbraco.Cms.Core;
using Umbraco.Cms.Core.Models;
using Umbraco.Cms.Web.Common.PublishedModels;

namespace PortfolioWebsite.ViewComponents
{
    public class PrimaryHeaderViewComponent(IPublishedContentQuery publishedContentQuery) : ViewComponent
    {
        public IViewComponentResult Invoke()
        {
            var settingsNode = publishedContentQuery
                .ContentAtRoot()
                .OfType<Settings>()
                .FirstOrDefault();

            var header = new PrimaryHeader(){
                HeaderTitle = settingsNode?.HeaderTitle ?? "My Portfolio",
                HeaderLinks = settingsNode?.Links ?? []
            };

            return View("PrimaryHeader", header);
        }
    }
}

public class PrimaryHeader
{
    public string? HeaderTitle { get; set; }
    public IEnumerable<Link>? HeaderLinks { get; set; }
}
