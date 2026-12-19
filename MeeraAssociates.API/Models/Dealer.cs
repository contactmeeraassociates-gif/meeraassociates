using System.ComponentModel.DataAnnotations;

namespace MeeraAssociates.API.Models
{
    public class Dealer
    {
        [Key]
        public string DealerId { get; set; } = string.Empty; // e.g. DLR1001

        public string UserId { get; set; } = string.Empty; // Linked ApplicationUser.Id
        
        [Required]
        [MaxLength(150)]
        public string DealerName { get; set; } = string.Empty;

        [Required]
        [EmailAddress]
        public string Email { get; set; } = string.Empty;

        [Required]
        public string Mobile { get; set; } = string.Empty;

        [Required]
        public string Username { get; set; } = string.Empty;

        public string Status { get; set; } = "Active"; // "Active" or "Inactive"

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? LastLoginAt { get; set; }

        // Navigation
        public ICollection<Client> Clients { get; set; } = new List<Client>();
        public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
    }
}
