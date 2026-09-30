using Microsoft.AspNetCore.Mvc;
using Umbraco.Cms.Web.Common.PublishedModels;

namespace PortfolioWebsite.ViewComponents
{
    public class MediaWithTextViewComponent() : ViewComponent
    {
        public IViewComponentResult Invoke(MediaWithText model)
        {
            return View("MediaWithText", model);
        }
    }
}