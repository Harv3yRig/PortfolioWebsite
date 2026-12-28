using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;
using MimeKit;
using PortfolioWebsite.Core.Interfaces;
using PortfolioWebsite.Core.ViewModels;

namespace PortfolioWebsite.Core.Services
{
    public class FormService(IOptions<MailgunSettings> mailgunOptions, ILogger<FormService> logger) : IFormService
    {
        private readonly MailgunSettings _mailgunSettings = mailgunOptions.Value;
        private readonly ILogger<FormService> _logger = logger;

        public async Task<bool> SendFormResponse(FormRequest request)
        {
            var body = $"Name: {request.Name}\nEmail: {request.Email}\nMessage: {request.Request}";
            var message = BuildMessage(_mailgunSettings.FromAddress, _mailgunSettings.ToAddress, "New Form Submission", body);
            var result = await Task.Run(() => SendEmail(message));
            if (!result)
            {
                _logger.LogWarning("Failed to send form submission email.");
                return false;
            }
            
            var confirmationBody = $"Thank you {request.Name}, for your submission. I will try to get back to you soon.";
            var internalMessage = BuildMessage(_mailgunSettings.ToAddress, request.Email, "New Form Submission (Internal)", confirmationBody);
            var internalResult = await Task.Run(() => SendEmail(internalMessage));
            if (!internalResult)
            {
                _logger.LogWarning("Failed to send internal form submission email.");
                return false;
            }

            return true;
        }

        private static MimeMessage BuildMessage(string from, string to, string subject, string body)
        {
            var message = new MimeMessage();
            message.From.Add(MailboxAddress.Parse(from));
            message.To.Add(MailboxAddress.Parse(to));
            message.Subject = subject;
            message.Body = new TextPart("plain")
            {
                Text = body
            };
            return message;
        }

        private bool SendEmail(MimeMessage content)
        {
            try
            {
                using var client = new SmtpClient();
                client.Connect(_mailgunSettings.Host, _mailgunSettings.Port, SecureSocketOptions.StartTls);
                client.Authenticate(_mailgunSettings.Username, _mailgunSettings.Password);
                client.Send(new SmtpSendRequest(content));
                client.Disconnect(true);
                return true;
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Failed to send email via Mailgun");
                return false;
            }
        }
    }
}
