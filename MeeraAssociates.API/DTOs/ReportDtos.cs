namespace MeeraAssociates.API.DTOs
{
    public class DashboardSummaryDto
    {
        public int TotalClients { get; set; }
        public int TotalDealers { get; set; }
        public int ActiveDealers { get; set; }
        public int AssignedClients { get; set; }
        public int UnassignedClients { get; set; }
        public int PendingCases { get; set; }
        public int CompletedCases { get; set; }
        public int TotalTransactions { get; set; }
        public int PendingTransactions { get; set; }
        public int CompletedTransactions { get; set; }
        public decimal TotalTransactionValue { get; set; }
        public decimal BuyVolume { get; set; }
        public decimal SellVolume { get; set; }
    }

    public class ReportFilterRequest
    {
        public string? ReportType { get; set; } = "transactions"; // transactions, dealers, clients, status
        public string? DateRange { get; set; } = "All"; // All, Today, Yesterday, 7D, Month
        public string? FromDate { get; set; }
        public string? ToDate { get; set; }
        public string? DealerId { get; set; }
        public string? ClientId { get; set; }
        public string? ScriptName { get; set; }
        public string? Status { get; set; }
        public string? TransactionType { get; set; }
    }

    public class UpdateProfileRequest
    {
        public string Name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Mobile { get; set; } = string.Empty;
    }

    public class NotificationDto
    {
        public string NotificationId { get; set; } = string.Empty;
        public string Title { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public string Type { get; set; } = string.Empty;
        public string? RelatedClientId { get; set; }
        public string? RelatedTransactionId { get; set; }
        public bool IsRead { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}
