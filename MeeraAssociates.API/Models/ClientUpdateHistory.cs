using System.ComponentModel.DataAnnotations;

namespace MeeraAssociates.API.Models
{
    public class ClientUpdateHistory
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string ClientId { get; set; } = string.Empty;

        public string Action { get; set; } = string.Empty;
        public string OldStatus { get; set; } = string.Empty;
        public string NewStatus { get; set; } = string.Empty;
        public string Message { get; set; } = string.Empty;
        public string Notes { get; set; } = string.Empty;

        public string? FieldName { get; set; }
        public string? OldValue { get; set; }
        public string? NewValue { get; set; }

        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
        public string UpdatedBy { get; set; } = string.Empty;
        public string UpdatedByRole { get; set; } = string.Empty;

        // Navigation
        public Client? Client { get; set; }
    }
}
