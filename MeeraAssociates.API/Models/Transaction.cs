using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MeeraAssociates.API.Models
{
    public class Transaction
    {
        [Key]
        public string TransactionId { get; set; } = string.Empty; // e.g. TX1001

        public string Date { get; set; } = DateTime.UtcNow.ToString("yyyy-MM-dd");

        public string ClientId { get; set; } = string.Empty;
        public string ClientName { get; set; } = string.Empty;

        public string DealerId { get; set; } = string.Empty;
        public string DealerName { get; set; } = string.Empty;

        [Required]
        public string ScriptName { get; set; } = string.Empty;

        [Required]
        public string TransactionType { get; set; } = "BUY"; // "BUY" or "SELL"

        [Column(TypeName = "decimal(18,2)")]
        public decimal SharePrice { get; set; }

        public int Quantity { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal Total { get; set; } // Server-calculated

        public string Status { get; set; } = "Completed"; // "Completed", "Pending", "Processing", "Cancelled"

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public string CreatedBy { get; set; } = "Admin";
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
        public string UpdatedBy { get; set; } = "Admin";

        // Navigation
        public Client? Client { get; set; }
        public Dealer? Dealer { get; set; }
    }
}
