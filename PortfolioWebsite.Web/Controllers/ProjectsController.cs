
using Microsoft.AspNetCore.Mvc;
using PortfolioWebsite.Core.Helpers;
using PortfolioWebsite.Core.ViewModels;
using Umbraco.Cms.Core;
using Umbraco.Cms.Web.Common.PublishedModels;

namespace PortfolioWebsite.Controllers
{
    public class ProjectsController(IPublishedContentQuery publishedContentQuery) : ControllerBase
    {
        private readonly IPublishedContentQuery _publishedContentQuery = publishedContentQuery;

        [HttpGet("/getProjects")]
        public async Task<IActionResult> GetProjects()
        {
            var projectsFolder = _publishedContentQuery
                .ContentAtRoot()
                .OfType<Settings>()
                .FirstOrDefault()?.Descendants<GithubProjectsFolder>()
                .FirstOrDefault();

            if (projectsFolder == null)
                return NotFound("Projects cannot be found");

            var projects = projectsFolder
                .Children()
                .OfType<GithubProject>()
                .Select(project => new ProjectViewModel
                {
                    Title = project.Title ?? string.Empty,
                    Description = project.Description ?? string.Empty,
                    Image = project.Image,
                    Url = project.Link
                })
                .Select(SerializationHelper.SerializeProject)
                .ToList();

            if (projects.Count > 0)
                return Ok(projects);

            return NoContent();
        }
    }
}
