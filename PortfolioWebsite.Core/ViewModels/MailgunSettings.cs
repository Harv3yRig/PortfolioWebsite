namespace PortfolioWebsite.Core.ViewModels
{
    public class MailgunSettings
    {
        public string Host { get; init; } = "smtp.mailgun.org";
        public int Port { get; init; } = 587;
        public string Username { get; init; } = string.Empty;
        public string Password { get; init; } = string.Empty;
        public string FromAddress { get; init; } = string.Empty;
        public string ToAddress { get; init; } = string.Empty;
    }
}
