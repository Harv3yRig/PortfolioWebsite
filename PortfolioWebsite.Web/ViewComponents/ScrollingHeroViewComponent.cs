using Microsoft.AspNetCore.Mvc;
using Umbraco.Cms.Web.Common.PublishedModels;

namespace PortfolioWebsite.ViewComponents
{
    public class ScrollingHeroViewComponent() : ViewComponent
    {
        public IViewComponentResult Invoke(ScrollingHero model)
        {
            return View("ScrollingHero", model);
        }
    }
}