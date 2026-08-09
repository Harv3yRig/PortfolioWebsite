using Microsoft.AspNetCore.Mvc;
using Umbraco.Cms.Core;
using Umbraco.Cms.Core.Models;
using Umbraco.Cms.Web.Common.PublishedModels;

namespace PortfolioWebsite.ViewComponents
{
    public class FooterViewComponent(IPublishedContentQuery publishedContentQuery) : ViewComponent
    {
        public IViewComponentResult Invoke()
        {
            var settingsNode = publishedContentQuery
                .ContentAtRoot()
                .OfType<Settings>()
                .FirstOrDefault();

            var footer = new Footer
            {
                Linkedin = settingsNode?.Linkedin,
                Github = settingsNode?.Github
            };

            return View("Footer", footer);
        }
    }
}

public class Footer
{
   public Link? Linkedin { get; set; }
   public Link? Github { get; set; }
}
