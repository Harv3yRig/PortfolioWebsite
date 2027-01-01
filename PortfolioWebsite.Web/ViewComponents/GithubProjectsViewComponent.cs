using Microsoft.AspNetCore.Mvc;
using PortfolioWebsite.Core.Helpers;
using PortfolioWebsite.Core.ViewModels;
using Umbraco.Cms.Core;
using Umbraco.Cms.Web.Common.PublishedModels;

namespace PortfolioWebsite.ViewComponents
{
    public class GithubProjectsComponentViewComponent(IPublishedContentQuery publishedContentQuery) : ViewComponent
    {
        public IViewComponentResult Invoke(GithubProjectsComponent model)
        {
            var settingsNode = publishedContentQuery
                .ContentAtRoot()
                .OfType<Settings>()
                .FirstOrDefault();

            var projectsFolder = settingsNode
                ?.Descendants<GithubProjectsFolder>()
                .FirstOrDefault();

            model.Projects = projectsFolder? //only takes 2 for inital load, rest will come from API request
                .Children()
                .OfType<GithubProject>()
                .Take(2)
                .Select(project => new ProjectViewModel
                {
                    Title = project.Title ?? string.Empty,
                    Description = project.Description ?? string.Empty,
                    Image = project.Image,
                    Url = project.Link
                })
                .ToList() ?? [];
            return View("GithubProjectsComponent", model);
        }
    }
}

namespace Umbraco.Cms.Web.Common.PublishedModels
{
    public partial class GithubProjectsComponent
    {
        public List<ProjectViewModel> Projects { get; set; } = [];
    }
}
