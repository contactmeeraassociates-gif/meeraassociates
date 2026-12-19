using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MeeraAssociates.API.Models
{
    public class Client
    {
        [Key]
        public string ClientId { get; set; } = string.Empty; // e.g. CL1001

        public string Date { get; set; } = DateTime.UtcNow.ToString("yyyy-MM-dd");

        [Required]
        [MaxLength(150)]
        public string ClientName { get; set; } = string.Empty;

        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        public string Mobile { get; set; } = string.Empty;

        [Required]
        public string ScriptName { get; set; } = string.Empty;

        [Column(TypeName = "decimal(18,2)")]
        public decimal SharePrice { get; set; }

        public int Quantity { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal Total { get; set; } // Server-calculated SharePrice * Quantity

        public string? AssignedDealerId { get; set; }
        public string? AssignedDealerName { get; set; }

        public string Status { get; set; } = "Pending"; // Pending, In Progress, On Hold, Completed, Cancelled
        public string LatestUpdate { get; set; } = "New Client Case";

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public string CreatedBy { get; set; } = "Admin";
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
        public string UpdatedBy { get; set; } = "Admin";
        public string UpdatedByRole { get; set; } = "admin";

        // Navigation
        public Dealer? AssignedDealer { get; set; }
        public ICollection<ClientUpdateHistory> Updates { get; set; } = new List<ClientUpdateHistory>();
    }
}
