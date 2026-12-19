using System.ComponentModel.DataAnnotations;

namespace MeeraAssociates.API.Models
{
    public class AuditLog
    {
        [Key]
        public int AuditLogId { get; set; }

        public string UserId { get; set; } = string.Empty;
        public string Role { get; set; } = string.Empty;
        public string Action { get; set; } = string.Empty;
        public string EntityName { get; set; } = string.Empty;
        public string EntityId { get; set; } = string.Empty;
        public string? OldValue { get; set; }
        public string? NewValue { get; set; }
        public DateTime Timestamp { get; set; } = DateTime.UtcNow;
        public string? IPAddress { get; set; }
    }

    public class SystemSetting
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string Key { get; set; } = string.Empty;

        public string Value { get; set; } = string.Empty;
        public string Category { get; set; } = "General";
        public DateTime UpdatedAt { get; set; } = DateTime.UtcNow;
    }
}
