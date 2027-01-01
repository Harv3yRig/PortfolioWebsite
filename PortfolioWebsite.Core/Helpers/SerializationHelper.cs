using PortfolioWebsite.Core.ViewModels;
using Umbraco.Cms.Core.Models;

namespace PortfolioWebsite.Core.Helpers
{

    public static class SerializationHelper
    {
        public static object? SerializeImage(MediaWithCrops? media)
        {
            if (media is null)
            {
                return new { };
            }

            return new
            {
                src = media?.Url(),
                alt = media?.Name,
                isVideo = media?.ContentType.Alias == "umbracoMediaVideo"
            };
        }

        public static object? SerializeLink(Link? link)
        {
            if (link is null)
            {
                return new { };
            }
            return new
            {
                href = link?.Url,
                text = link?.Name,
                target = link?.Target
            };
        }

        // Shape expected by the CarouselSlide React component. Used by both the
        // GithubProjects view (initial render) and /getProjects (full list).
        public static object SerializeProject(ProjectViewModel project)
        {
            return new
            {
                name = project.Title,
                description = project.Description,
                image = SerializeImage(project.Image),
                url = SerializeLink(project.Url)
            };
        }
    }
}
