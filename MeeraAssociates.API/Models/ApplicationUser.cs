using Microsoft.AspNetCore.Identity;

namespace MeeraAssociates.API.Models
{
    public class ApplicationUser : IdentityUser
    {
        public string FullName { get; set; } = string.Empty;
        public string Role { get; set; } = string.Empty; // "Admin" or "Dealer"
        public string? DealerId { get; set; } // Linked if Role == "Dealer"
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? LastLoginAt { get; set; }
        public bool IsActive { get; set; } = true;
    }
}
