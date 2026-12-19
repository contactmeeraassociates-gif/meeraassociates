using System.ComponentModel.DataAnnotations;

namespace MeeraAssociates.API.Models
{
    public class Notification
    {
        [Key]
        public string NotificationId { get; set; } = string.Empty;

        public string RecipientUserId { get; set; } = string.Empty; // User ID or "all"
        public string RecipientRole { get; set; } = "all"; // "admin", "dealer", or "all"
        public string? RecipientDealerId { get; set; }

        [Required]
        public string Title { get; set; } = string.Empty;

        [Required]
        public string Message { get; set; } = string.Empty;

        public string Type { get; set; } = "info";
        public string? RelatedClientId { get; set; }
        public string? RelatedTransactionId { get; set; }

        public bool IsRead { get; set; } = false;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
