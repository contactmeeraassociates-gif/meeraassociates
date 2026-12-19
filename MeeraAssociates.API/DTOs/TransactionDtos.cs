using System.ComponentModel.DataAnnotations;

namespace MeeraAssociates.API.DTOs
{
    public class CreateTransactionRequest
    {
        public string? ClientId { get; set; }
        public string? DealerId { get; set; }

        [Required]
        public string ScriptName { get; set; } = string.Empty;

        [Required]
        public string TransactionType { get; set; } = "BUY"; // BUY / SELL

        [Range(0.01, double.MaxValue)]
        public decimal SharePrice { get; set; }

        [Range(1, int.MaxValue)]
        public int Quantity { get; set; }

        public string Status { get; set; } = "Completed";
    }

    public class TransactionDto
    {
        public string TransactionId { get; set; } = string.Empty;
        public string Date { get; set; } = string.Empty;
        public string ClientId { get; set; } = string.Empty;
        public string ClientName { get; set; } = string.Empty;
        public string DealerId { get; set; } = string.Empty;
        public string DealerName { get; set; } = string.Empty;
        public string ScriptName { get; set; } = string.Empty;
        public string TransactionType { get; set; } = string.Empty;
        public decimal SharePrice { get; set; }
        public int Quantity { get; set; }
        public decimal Total { get; set; }
        public string Status { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
        public string CreatedBy { get; set; } = string.Empty;
    }
}
