using System;
using System.Collections.Generic;
using System.Text;

namespace PortfolioWebsite.Core.ViewModels
{
    public class FormRequest
    {
        public string Name { get; init; } = string.Empty;
        public string Email { get; init; } = string.Empty;
        public string Request { get; init; } = string.Empty;
    }
}
