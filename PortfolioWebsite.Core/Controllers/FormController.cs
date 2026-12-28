using Microsoft.AspNetCore.Mvc;
using PortfolioWebsite.Core.Interfaces;
using PortfolioWebsite.Core.ViewModels;

namespace PortfolioWebsite.Core.Controllers
{
    public class FormController(IFormService formService) : ControllerBase
    {
        private readonly IFormService _formService = formService;

        [HttpPost("/sendForm")]
        public async Task<IActionResult> SendFormRequest([FromBody] FormRequest request)
        {
            if (string.IsNullOrEmpty(request.Email))
                return BadRequest("Email could not be found");

            var response = await _formService.SendFormResponse(request);
            if (response)
                return Ok("Request Submitted");

            return BadRequest("Unable to send form request");
        }
    }
}
