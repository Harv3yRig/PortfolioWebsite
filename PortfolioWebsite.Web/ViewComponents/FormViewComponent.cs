using Microsoft.AspNetCore.Mvc;
using Umbraco.Cms.Web.Common.PublishedModels;

namespace PortfolioWebsite.ViewComponents
{
    public class FormViewComponent() : ViewComponent
    {
        public IViewComponentResult Invoke(Form model)
        {
            return View("Form", model);
        }
    }
}